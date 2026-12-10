import type { DeckItem } from '@/components/Story/Deck'

const SESSIONS = { to: '/core/security', label: 'Read more about auth and sessions' }
const PERMISSIONS = { to: '/core/security', label: 'Read more about permissions' }
const SCOPES = { to: '/core/scopes', label: 'Read more about scopes and roles' }

/** What happens on a call, in the order the runner does it (@pikku/core: http-runner, then function-runner). */
export const PIPELINE: DeckItem[] = [
  { name: 'Rate limit', gist: 'HTTP and MCP calls, counted first', title: 'Too many calls are turned away', text: 'Calls arriving over HTTP or MCP are counted first. Over the limit, the caller gets a 429 and nothing else runs. You set one limit for everything, or one per function. It needs a rate limit service, and calls inside your app are not counted.', snippet: 'addGlobalRateLimiter', focus: [['addGlobalRateLimiter(', '})']] },
  { name: 'Middleware', gist: 'Wraps everything below', title: 'Middleware wraps the call', text: 'Middleware you register globally, on the wiring or on the function runs around everything below. This is where a cookie, token or API key is usually read.', snippet: 'functionMiddleware', focus: ['middleware:'] },
  { name: 'Auth', gist: 'Who is calling?', title: 'The caller is identified', text: 'The session is resolved and handed to the function. A function made with pikkuFunc refuses a call that has none. One made with pikkuSessionlessFunc lets it through, unless it or its wiring asks for auth.', snippet: 'sessionFunction', focus: ['auth: true', '{ session }', 'session!.userId'], more: SESSIONS },
  { name: 'Read-only check', gist: 'A read-only session only reads', title: 'A read-only session can only read', text: 'If the session is marked read-only, any function not declared read-only refuses it.', snippet: 'eb-exposed-public-on-purpose', focus: ['readonly: true'] },
  { name: 'Scopes', gist: 'Every listed scope, or no entry', title: 'The session must hold every scope', text: 'Each scope the function lists has to be on the session. One missing scope refuses the call.', snippet: 'scopedFunction', focus: ['scopes:'], more: SCOPES },
  { name: 'Feature flag', gist: 'Switched off means refused', title: 'Switched-off features stay off', text: 'If the function belongs to a feature flag and the flag is off for this caller, the call is refused. The flag is read on every call, so you can flip it while the app runs.', snippet: 'co-func-feature-flag', focus: ['featureFlag:'] },
  { name: 'Validation', gist: 'Bad input never arrives', title: 'The input is checked', text: 'Defaults from your input schema are filled in, then the input is validated against it. Bad input never reaches your code.', snippet: 'co-func-zod', focus: [['input: z.object', '}),']] },
  { name: 'Permissions', gist: 'This caller, on this data', title: 'This caller, on this data', text: 'Permission checks see the session and the validated input, so they can ask questions such as whether this order is yours. If you list several, passing any one is enough.', snippet: 'co-permission-on-func', focus: [['permissions: {', '},']], more: PERMISSIONS },
  { name: 'Services', gist: 'Built, handed in, closed after', title: 'Services are handed in', text: 'Services for this call are built and passed to your function, then closed when it finishes. Reading raw secrets inside a function throws.', snippet: 'shopWireServices', focus: ['async (singletonServices, wire)', 'createInvocationAudit(', 'kysely: createAuditedKysely'] },
  { name: 'Your function', gist: 'Only now does your code run', title: 'Now your code runs', text: 'It receives its services, the input and details of the call, and returns a result. Everything above has already happened.', snippet: 'listItems', focus: [['func: async (', ') => {']], main: true },
  { name: 'Audit', gist: 'Who did what, written down', title: 'The call is written down', text: 'With audit switched on and an audit store wired, the events from this call are recorded along with who made it.', snippet: 'co-audit-function', focus: ['audit: true', ['await auditLog.write', '});']] },
  { name: 'Telemetry', gist: 'Traces, logs and metrics over OTLP', title: 'And you can see it happened', text: 'Under pikku serve and standalone builds, traces, logs and process metrics can be exported over OTLP to your own collector. Serverless deploys do not export them yet.', snippet: 'co-telemetry', focus: ['otlpSinks.add('] },
]

const WHAT = 'what it is'
const WHO = 'who may call it'
const WHERE = 'where it shows up'
const RUN = 'how it runs'
const FLOW = 'inside a workflow'
const GETS = 'what it receives'

/** Settings on the function itself (CorePikkuFunctionConfig), grouped by the question they answer. */
export const PROPERTIES: DeckItem[] = [
  { group: WHAT, name: 'description', title: 'Say what it does', text: 'What the function does, in words. An AI agent choosing between tools reads this.', snippet: 'shopGetProfile', focus: ['description:'] },
  { group: WHAT, name: 'input / output', title: 'Shape what goes in and out', text: 'The schemas for what goes in and what comes out. They are also the types, so there is nothing to keep in step.', snippet: 'co-func-zod', focus: [['input: z.object', '}),'], ['output: z.object', '}),']] },
  { group: WHAT, name: 'version', title: 'Keep old callers working', text: 'Keeps an old contract running beside a new one, so callers move when they are ready.', snippet: 'shopVersionedItem', focus: ['version: 1', 'version: 2'] },
  { group: WHO, name: 'auth', title: 'Require a signed-in user', text: 'On a sessionless function, auth: true asks for a signed-in user however it is called. A pikkuFunc always needs one. A wiring can ask for a session the function does not, never the reverse.', snippet: 'co-session-optional', focus: ['pikkuSessionlessFunc', 'auth: false'], more: SESSIONS },
  { group: WHO, name: 'scopes', title: 'Demand scopes on the session', text: 'What the session must hold. All of them are required, and they are checked before permissions.', snippet: 'scopedFunction', focus: ['scopes:'], more: SCOPES },
  { group: WHO, name: 'permissions', title: 'Check this caller on this data', text: 'Checks that run before your code, with the input in hand. Any one passing admits the caller.', snippet: 'co-permission-on-func', focus: [['permissions: {', '},']], more: PERMISSIONS },
  { group: WHO, name: 'middleware', title: 'Wrap it everywhere', text: 'Wraps this function wherever it is called from. Middleware on a wiring only wraps that one way in.', snippet: 'functionMiddleware', focus: ['middleware:'] },
  { group: WHO, name: 'rateLimit', title: 'Give it its own rate limit', text: 'This function’s own limit for HTTP and MCP calls, replacing the global one. Set it to false to exempt a health check or a webhook.', snippet: 'co-rate-limit-func', focus: ['rateLimit:'] },
  { group: WHERE, name: 'expose', title: 'Let your apps call it by name', text: 'Lets your apps call the function by name from outside. With no sign-in, permission or addon gate, that means anyone can.', snippet: 'co-func-expose', focus: ['expose: true'] },
  { group: WHERE, name: 'mcp', title: 'Offer it to MCP clients', text: 'Offers the function to MCP clients as a tool, with no separate wiring.', snippet: 'wa-mcp-expose-true', focus: ['mcp: true'] },
  { group: WHERE, name: 'readonly', title: 'Promise it only reads', text: 'Declares that the function only reads. Read-only sessions can call it and nothing else. If an agent run is interrupted mid-call, the result of a read-only call is dropped rather than reported.', snippet: 'eb-exposed-public-on-purpose', focus: ['readonly: true'] },
  { group: WHERE, name: 'approvalRequired', title: 'Ask a person first', text: 'Under an agent’s explicit approval policy, calling this pauses until a person approves. You can write the sentence they are shown.', snippet: 'approvalDescription', focus: ['approvalRequired: true', 'approvalDescription: refundOrderApproval'] },
  { group: WHERE, name: 'node', title: 'Show it as a node in a graph', text: 'displayName, category and type are all required, and the CLI reports each one that is missing. type is trigger, which starts a flow, action, which does work and passes it on, or end, which finishes a branch, and any other value is PKU124. errorOutput gives it an error port. It is read from your source, so write it as an object literal, and it is recorded with the function’s name, description, tags and schema names.', snippet: 'co-node-metadata', focus: [['node: {', '},']], more: { to: '/docs/pikku-cli/errors/pku124', label: 'What PKU124 means' } },
  { group: RUN, name: 'audit', title: 'Write every call down', text: 'Turns on the audit log for this function. With transactional durability each entry is waited for and a failed one fails the function; it is not part of your database transaction.', snippet: 'co-audit-function', focus: ['audit: true'] },
  { group: RUN, name: 'featureFlag', title: 'Switch it on and off', text: 'Ties the function to a feature you can switch on and off at runtime. It controls availability, not who is allowed.', snippet: 'co-func-feature-flag', focus: ['featureFlag:'] },
  { group: RUN, name: 'tags', title: 'Choose what goes in a build', text: 'Chooses which functions go into a build. They have no effect while the app runs.', snippet: 'co-treeshake-tags', focus: ['tags:'] },
  { group: RUN, name: 'deploy', title: 'Serverless or server', text: 'Whether the function is deployed as serverless or on a server, or left for the build to decide.', snippet: 'co-func-deploy', focus: ['deploy:'] },
  { group: GETS, name: 'wire', title: 'What it knows about the call', text: 'The third argument. rpc, for calling other functions, and getCredential are always there. The session, with setSession, clearSession, getSession and hasSessionChanged, and pikkuUserId are there when one was resolved. The rest depends on how it was called: http, channel, queue, scheduledTask, cli, mcp, trigger, gateway, workflow, workflowStep, graph or scenario. Destructure only what you need, and the function stays free of how it was reached.', snippet: 'co-func-wire-http' },
  { group: FLOW, name: 'workflowQueued', title: 'Give it its own worker', text: 'When a workflow step uses this function, the step goes onto a queue of its own instead of running inside the orchestrator. Without a queue service, that step throws.', snippet: 'co-workflow-queued', focus: ['workflowQueued:'] },
  { group: FLOW, name: 'compensate', title: 'Undo it when a workflow unwinds', text: 'How to undo this function when a workflow that called it unwinds.', snippet: 'co-workflow-compensate', focus: [['compensate:', '},']] },
]

const pick = (...names: string[]) => names.map((n) => PROPERTIES.find((p) => p.name === n)!)

/** The same settings, as six slides of three or four, each answering one question. */
export const PROPERTY_SLIDES: DeckItem[] = [
  { name: 'The contract', title: 'The contract', text: '', parts: pick('description', 'input / output', 'version') },
  { name: 'Who may call it', title: 'Who may call it', text: '', parts: pick('auth', 'scopes', 'permissions', 'middleware') },
  { name: 'How it is reached', title: 'How it is reached', text: '', parts: pick('expose', 'mcp', 'rateLimit', 'node') },
  { name: 'Safety and records', title: 'Safety and records', text: '', parts: pick('readonly', 'approvalRequired', 'audit', 'featureFlag') },
  { name: 'What it receives', title: 'What it receives', text: '', parts: pick('wire') },
  { name: 'Running and shipping', title: 'Running and shipping', text: '', parts: pick('tags', 'deploy', 'workflowQueued', 'compensate') },
]

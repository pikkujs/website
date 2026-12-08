import type { DeckItem } from '@/components/Story/Deck'
import { inGroups } from '@/components/Story/Timeline'

const INTERNAL = { to: '/docs/wiring/rpcs/internal', label: 'Read more about internal calls' }
const EXTERNAL = { to: '/docs/wiring/rpcs/external', label: 'Read more about the public endpoint' }
const DEPLOY = { to: '/docs/wiring/rpcs/deployment', label: 'Read more about deployments' }
const SESSIONS = { to: '/docs/core-features/user-sessions', label: 'Read more about auth and sessions' }
const PERMISSIONS = { to: '/docs/core-features/permission-guards', label: 'Read more about permissions' }
const ERRORS = { to: '/docs/core-features/errors', label: 'Read more about errors' }

/**
 * The web app cancelling an order, in the order it is handled: the generated client (cli serialize-rpc-wrapper.ts),
 * the generated endpoint (serialize-public-rpc.ts), then @pikku/core wirings/rpc/rpc-runner.ts and the function runner.
 */
export const STORY: DeckItem[] = [
  { name: 'The client', gist: 'Typed from your functions', title: 'The web app calls it by name', text: 'The shop’s web app calls cancelOrder through the generated client. The name, the input and the result are typed from your functions, so a renamed function or a wrong field fails to compile in the app. The client adds the user’s token and posts the call.', snippet: 'ft-rpc-client-error', more: EXTERNAL },
  { name: 'One endpoint', gist: 'POST /rpc/:rpcName', title: 'One route takes every call', text: 'With rpc turned on in the config’s scaffold, Pikku generates a single route, POST /rpc/:rpcName, and a small function behind it. The route itself is open; what is allowed is decided per function in the next steps. It is still an HTTP route, so rate limits apply.', snippet: 'wb-rpc-exposed-endpoint', more: EXTERNAL },
  { name: 'Exposed?', gist: 'Only expose: true gets through', title: 'Only functions you exposed answer', text: 'The endpoint only reaches functions marked expose: true, as cancelOrder is; most of the shop’s functions are not. Asking for one that is not exposed gets a 404, the same as a name that does not exist, so nobody can probe for your internal functions.', snippet: 'co-func-expose' },
  { name: 'Which version', gist: 'An old client is told so', title: 'An outdated caller is refused, not guessed', text: 'A client built against getItem@v1 asks for that version by name. If this server no longer has it, the call is refused with a message to update, rather than quietly handed the latest version.', more: { to: '/core/versioning', label: 'See versioning' }, snippet: 'co-versioning-invoke', focus: ['getItem@v1'] },
  { name: 'Where it lives', gist: 'Here, an addon, or elsewhere', title: 'The function is found', text: 'A plain name is a function in this app. A name such as stripe:chargeGet belongs to an addon. If the name is not here and a deployment service is set up, the call is passed to the deployment that has it.', more: DEPLOY, snippet: 'co-wire-rpc-remote', focus: ['rpc.invoke', 'rpc.mesh'] },
  { name: 'Checks', gist: 'The function’s own rules', title: 'Then it is checked like any call', text: 'The endpoint was open, but cancelOrder is not. It needs a session, the orders:cancel scope, and isOrderOwner to pass for this order. Input is validated against its schema. A call from a stranger stops here.', more: PERMISSIONS, snippet: 'cancelOrder', focus: ['orders:cancel', 'isOrderOwner'] },
  { name: 'Your function', gist: 'Runs as its own span', title: 'cancelOrder runs', text: 'It runs exactly as it would from a route or an agent, as its own span in the caller’s trace.', main: true, snippet: 'cancelOrder', focus: ['func:'] },
  { name: 'Onward calls', gist: 'Same session, same trace', title: 'It can call other functions the same way', text: 'Inside any function, rpc.invoke calls another by name with the same session and the same trace. The shop’s low-stock sweep calls onLowStock for each item this way. Calls between functions are never rate limited, and each callee runs its own checks.', snippet: 'rpcInternalCall', more: INTERNAL },
  { name: 'The answer', gist: 'JSON, or an error status', title: 'The result goes back to the app', text: 'The result comes back as JSON and arrives in the app with its type. A thrown error becomes its registered status, and the client throws it as an error carrying that status and the server’s message.', more: ERRORS, snippet: 'ft-rpc-client-error' },
]

const FUNC = 'on the function'
const INSIDE = 'inside a function'
const APP = 'in the app'
const SETUP = 'setting it up'

/** functions.types.ts (expose, remote, auth), rpc-types.ts (PikkuRPC), the generated client, wire-addon.ts (expose). */
export const PROPERTIES: DeckItem[] = [
  { group: FUNC, name: 'expose', title: 'Let the app call it', text: 'Makes the function reachable through POST /rpc/<name>. Without a session requirement or a permission, that means anyone can call it, so pair it with auth.', snippet: 'rpcFunc', more: EXTERNAL },
  { group: FUNC, name: 'auth', title: 'Exposed, but signed in', text: 'An exposed function that needs a session refuses callers without one. A sessionless function stays open unless it says auth: true.', snippet: 'eb-exposed-requires-session', more: SESSIONS },
  { group: FUNC, name: 'permissions', title: 'Exposed, but only to the owner', text: 'Permissions run however the function is called, so the public endpoint gets the same checks as everything else.', snippet: 'eb-exposed-with-permission', more: PERMISSIONS },
  { group: FUNC, name: 'remote', title: 'Part of a remote addon', text: 'Publishes the function in your package’s remote surface, which is what an app using it as a remote addon gets a typed client for.', more: { to: '/docs/addon/consuming', label: 'Read more about addons' }, snippet: 'ft-rpc-remote', focus: ['remote: true'] },
  { group: INSIDE, name: 'rpc.invoke', title: 'Call another function', text: 'By name, fully typed, with the caller’s session and trace. Falls through to the deployment service when the function is not in this app.', snippet: 'rpcInternalCall', more: INTERNAL },
  { group: INSIDE, name: 'rpc.mesh', title: 'Call another deployment', text: 'Always goes through the deployment service, to whichever deployment registered the function. Without a deployment service it throws.', snippet: 'wb-rpc-remote-call', more: DEPLOY },
  { group: INSIDE, name: 'rpc.exposed', title: 'Call only what is exposed', text: 'The same as invoke, but refuses anything not marked expose: true. The generated endpoint is built on it.', snippet: 'wb-rpc-exposed-endpoint' },
  { group: INSIDE, name: 'rpc.startWorkflow', title: 'Start a workflow', text: 'Starts a workflow by name and returns its runId straight away.', snippet: 'wa-wf-start', more: { to: '/wires/workflow', label: 'See workflows' } },
  { group: INSIDE, name: 'rpc.agent', title: 'Run an agent', text: 'Runs or streams one of your agents, and resumes or approves a paused run.', more: { to: '/wires/agent', label: 'See AI agents' }, snippet: 'ft-rpc-agent', focus: ['rpc.agent'] },
  { group: APP, name: 'invoke', title: 'Call an exposed function', text: 'The generated client’s main call: a name and its input, with the result typed.', snippet: 'rpcClient', more: EXTERNAL },
  { group: APP, name: 'setServerUrl', title: 'Point it at your server', text: 'Where the client sends its calls.', snippet: 'rpcClient' },
  { group: APP, name: 'setAuthorizationJWT', title: 'Send who is calling', text: 'Adds a bearer token to every call. setAPIKey does the same for an API key.', snippet: 'rpcClient', more: SESSIONS },
  { group: APP, name: 'startWorkflow', title: 'Workflows from the app', text: 'startWorkflow returns a run id and workflowStatus reads where it is, through the generated workflow routes. runWorkflow waits for the result.', snippet: 'ft-rpc-client-workflow' },
  { group: APP, name: 'agent', title: 'Agents from the app', text: 'agent.run waits for the answer; agent.stream hands you the events as they arrive.', snippet: 'ft-rpc-client-agent' },
  { group: APP, name: 'React Query', title: 'Hooks for React', text: 'pikku all also writes React Query hooks over the same calls. The shop’s order page reads with usePikkuQuery and cancels with usePikkuMutation.', more: { to: '/docs/wiring/rpcs/react-query', label: 'Read more about React Query' }, snippet: 'ft-rpc-react' },
  { group: SETUP, name: 'scaffold.rpc', title: 'Generate the endpoint', text: 'Turns on the generated POST /rpc/:rpcName route.', more: EXTERNAL, snippet: 'cfg-scaffold-rpc' },
  { group: SETUP, name: 'pikku all', title: 'Generate the client', text: 'pikku all writes the typed client for each backend, under .pikku/sdk/<backend>/exposed. There is no path to configure.', snippet: 'cmd-sdk' },
  { group: SETUP, name: 'wireAddon expose', title: 'Expose an addon’s functions', text: 'true, false, or a list of the addon’s functions that the endpoint may reach.', snippet: 'ea-addon-expose' },
  { group: SETUP, name: 'DeploymentService', title: 'Calls between deployments', text: 'Each deployment registers the functions it hosts, and mesh calls are sent to it. Implementations exist for Postgres, MySQL, SQLite, MongoDB and Redis, and for Lambda, Azure Functions and Cloudflare.', snippet: 'wb-rpc-deployment-start', more: DEPLOY },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(PROPERTIES, [
  [FUNC, 'On the function'],
  [INSIDE, 'Inside a function'],
  [APP, 'In the app'],
  [SETUP, 'Setting it up'],
])

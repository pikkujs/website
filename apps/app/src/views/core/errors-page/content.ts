import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against @pikku/core 0.12.166 (errors/*, handle-error, wirings/http/http-runner, wirings/channel/local,
   wirings/mcp/mcp-runner, wirings/queue/queue-runner, wirings/workflow/pikku-workflow-service, function/function-runner)
   and @pikku/schema-cfworker 0.12.9, and by running the shop's error-handling examples through @pikku/core's HTTP
   runner with NODE_ENV set to development and to production. */

const CLIENT = { to: '/clients/sdks', label: 'Read more about the typed clients' }
const FUNCTIONS = { to: '/core/function', label: 'Read more about functions' }

/** Three cups asked for, two on the shelf: one error, from the throw to what the caller reads. */
export const STORY: DeckItem[] = [
  { name: 'Built in', gist: 'NotFoundError is a 404', title: 'Throw one of Pikku’s classes', text: 'Each built-in error already has a status and a message. NotFoundError answers 404, and the message you pass replaces the default one the caller would see.', snippet: 'er-builtin', focus: ['throw new NotFoundError'], more: FUNCTIONS },
  { name: 'Your own', gist: 'extends PikkuError', title: 'Name a failure the shop has', text: 'Extend PikkuError and register the class with addError, giving it a status and the message a caller gets when you pass none. A payload property travels with it, for the details a screen needs.', snippet: 'er-define', focus: ['extends PikkuError', 'payload:', 'status: 409'] },
  { name: 'Throw it', gist: 'A 409 with a payload', title: 'Throw it where the rule is', text: 'Three cups asked for, two on the shelf. The function throws, nothing is written, and the caller gets a 409 with the message “Only 2 left” and the payload, whichever way it called.', snippet: 'er-throw', focus: ['throw new NotEnoughStockError'], main: true },
  { name: 'Catch it', gist: 'status, name, message', title: 'The client gets the status, name and message', text: 'Over HTTP the body is the error’s name, its message, its payload and an errorId to find the call in your logs. The generated client throws a PikkuFetchError carrying them.', snippet: 'ft-rpc-client-error', focus: ['PikkuFetchError', 'error.status'], more: CLIENT },
  { name: 'Inherit', gist: 'No addError needed', title: 'A subclass answers like its parent', text: 'Pikku looks the class up, then its parents. BasketLockedError extends ConflictError, so it answers 409 with ConflictError’s message without being registered.', snippet: 'er-subclass' },
  { name: 'Keep it in', gist: '5xx messages stay home', title: 'A server fault tells the caller nothing useful to an attacker', text: 'For a 5xx, production callers get the class’s registered message and no payload. The text you threw is only sent outside production. Log what you need before you throw: Pikku does not log registered errors for you.', snippet: 'er-upstream', focus: ['logger.warn', 'throw new BadGatewayError'] },
  { name: 'Not registered', gist: 'A plain Error is a 500', title: 'An error Pikku does not know is a bare 500', text: 'Throw a plain Error, or anything not registered, and the caller gets status 500 and the errorId, nothing else, in production. Pikku logs its message as an error.', snippet: 'er-queue', focus: ["throw new Error('Still out of stock')"] },
  { name: 'Expected', gist: 'isExpectedError', title: 'Tell a refusal from a bug', text: 'isExpectedError is true for any PikkuError, and for an error marked expected after it crossed a workflow step. Log those by their message and keep stacks for the rest.', snippet: 'er-expected', focus: ['isExpectedError(error)'] },
]

/** The classes in @pikku/core/errors, by status, with when each is thrown. */
export type StatusRow = { status: number; names: string[]; when: string }

export const CALLER_ROWS: StatusRow[] = [
  { status: 400, names: ['BadRequestError'], when: 'The request is malformed.' },
  { status: 401, names: ['UnauthorizedError', 'MissingSessionError', 'InvalidSessionError'], when: 'No session, or one that is not valid. Pikku throws MissingSessionError for a function that needs a session.' },
  { status: 401, names: ['AIProviderAuthError'], when: 'The AI provider’s key is missing or wrong.' },
  { status: 402, names: ['PaymentRequiredError'], when: 'Payment or a plan is needed.' },
  { status: 403, names: ['ForbiddenError'], when: 'Signed in, but not allowed. A failed permission check.' },
  { status: 403, names: ['MissingScopeError'], when: 'The session lacks a scope the function asks for. The payload names it.' },
  { status: 403, names: ['ReadonlySessionError'], when: 'A read-only session called a function that writes.' },
  { status: 403, names: ['InvalidOriginError'], when: 'The request came from an origin that is not allowed.' },
  { status: 403, names: ['MissingCredentialError', 'CredentialRejectedError'], when: 'A user’s credential is not connected, or the other service refused it.' },
  { status: 403, names: ['LocalEnvironmentOnlyError'], when: 'Something only for local development was called elsewhere.' },
  { status: 404, names: ['NotFoundError'], when: 'Nothing there. Also an unmatched route.' },
  { status: 405, names: ['MethodNotAllowedError'], when: 'The route does not take this method.' },
  { status: 406, names: ['NotAcceptableError'], when: 'Nothing matches the Accept header.' },
  { status: 407, names: ['ProxyAuthenticationRequiredError'], when: 'A proxy wants credentials.' },
  { status: 408, names: ['RequestTimeoutError'], when: 'The request took too long to arrive.' },
  { status: 409, names: ['ConflictError'], when: 'Clashes with what is stored, such as a duplicate.' },
  { status: 409, names: ['SystemRoleImmutableError', 'SystemRoleShadowedError'], when: 'A change to a role declared in code, or a new role with its name.' },
  { status: 410, names: ['GoneError'], when: 'It existed and was removed.' },
  { status: 411, names: ['LengthRequiredError'], when: 'Content-Length is missing.' },
  { status: 412, names: ['PreconditionFailedError'], when: 'A precondition header did not hold.' },
  { status: 413, names: ['PayloadTooLargeError'], when: 'The body is over the size limit.' },
  { status: 414, names: ['URITooLongError'], when: 'The URL is too long.' },
  { status: 415, names: ['UnsupportedMediaTypeError'], when: 'The Content-Type is not one it takes.' },
  { status: 416, names: ['RangeNotSatisfiableError'], when: 'The requested range is outside the file.' },
  { status: 417, names: ['ExpectationFailedError'], when: 'The Expect header cannot be met.' },
  { status: 422, names: ['UnprocessableContentError'], when: 'The input failed its schema. The message lists what failed.' },
  { status: 423, names: ['LockedError'], when: 'The thing is locked.' },
  { status: 429, names: ['TooManyRequestsError'], when: 'Over a rate limit.' },
]

export const SERVER_ROWS: StatusRow[] = [
  { status: 500, names: ['InternalServerError'], when: 'Something failed on our side.' },
  { status: 500, names: ['MissingServiceError'], when: 'A service the code needs was never created.' },
  { status: 500, names: ['PikkuMissingMetaError'], when: 'Generated metadata is missing: the deploy is older than the code. Run pikku all.' },
  { status: 500, names: ['InvalidMiddlewareWireError'], when: 'A middleware ran on a kind of call it does not support.' },
  { status: 500, names: ['MissingSchemaError'], when: 'A schema was not generated.' },
  { status: 500, names: ['NetworkHostNotAllowedError'], when: 'An outbound request was refused by the network policy.' },
  { status: 500, names: ['WeakKeyMaterialError'], when: 'A configured secret is too weak to use.' },
  { status: 501, names: ['NotImplementedError'], when: 'Not built yet, such as a function marked mock.' },
  { status: 502, names: ['BadGatewayError'], when: 'A service you called answered badly.' },
  { status: 502, names: ['AgentOutputValidationError'], when: 'The model’s answer did not match the agent’s output schema.' },
  { status: 503, names: ['ServiceUnavailableError'], when: 'Down or overloaded for now.' },
  { status: 503, names: ['FeatureUnavailableError'], when: 'The function’s feature flag is off. The payload names the flag.' },
  { status: 503, names: ['AIProviderNotConfiguredError'], when: 'No AI provider is set up.' },
  { status: 504, names: ['GatewayTimeoutError'], when: 'A service you called did not answer in time.' },
  { status: 505, names: ['HTTPVersionNotSupportedError'], when: 'The HTTP version is not supported.' },
  { status: 524, names: ['MaxComputeTimeReachedError'], when: 'The function ran past its time limit.' },
]

const HTTP = 'http'
const SOCKET = 'websocket'
const MCP = 'mcp'
const QUEUE = 'queue'
const WORKFLOW = 'workflow'

/** The same throw, as each kind of caller receives it. */
const WIRES: DeckItem[] = [
  { group: HTTP, name: 'a 4xx', title: 'Your message and your payload', text: 'The status from addError, and a JSON body with the name, the message you threw (or the registered one if you passed none), the payload and the errorId.', snippet: 'er-throw', focus: ['throw new NotEnoughStockError'] },
  { group: HTTP, name: 'a 5xx', title: 'The registered message, in production', text: 'Outside production the thrown message and the payload are sent too, and an unregistered error’s stack, because exposeErrors is on by default there. Set it to false to hide them. In production it is always off.', snippet: 'ft-http-host', focus: ['exposeErrors: true'] },
  { group: HTTP, name: 'respondWith404', title: 'Let a host handle what is not yours', text: 'With respondWith404 false, a NotFoundError writes nothing, so Express or Next.js can carry on to its own routes. That includes one your function threw.', snippet: 'ft-http-host', focus: ['respondWith404: false'] },
  { group: SOCKET, name: 'a failed message', title: 'An error message, then the socket closes', text: 'When a message’s function throws, the socket is sent { error, errorId } and closed. error is the class’s registered message, not the one you threw; outside production an unregistered error’s own message is sent, with errorName. Here a shopper who does not own the order fails the permission and is disconnected.', snippet: 'wireChannel', focus: ['permissions:'] },
  { group: MCP, name: 'mcpCode', title: 'A JSON-RPC code for AI clients', text: 'An error registered with an mcpCode reaches the client with that code and the registered message. BadRequestError has -32600, NotFoundError -32601 and TooManyRequestsError -32000. Everything else is -32603, Internal error.', snippet: 'wa-mcp-error', focus: ['mcpCode'] },
  { group: QUEUE, name: 'throw or discard', title: 'A throw is retried, a discard is not', text: 'An error fails the attempt, and the queue’s own retry settings decide what happens next, whatever the class. queue.discard ends the job without a retry, and queue.fail fails it on purpose.', snippet: 'er-queue', focus: ['queue!.discard', "throw new Error('Still out of stock')"] },
  { group: WORKFLOW, name: 'retries', title: 'A step that throws runs again', text: 'Five retries unless the step says otherwise, for any error, a PikkuError included. When they run out the run stops with the error’s message. It is stored as data, so afterwards it is a plain Error: check isExpectedError, not instanceof.', snippet: 'wa-wf-rpc-step-syntax', focus: ['retries: 3'] },
]

export const WIRE_SECTIONS = [
  { group: HTTP, title: 'HTTP and RPC', label: 'HTTP' },
  { group: SOCKET, title: 'WebSockets', label: 'WebSocket' },
  { group: MCP, title: 'MCP', label: 'MCP' },
  { group: QUEUE, title: 'Queues', label: 'Queue' },
  { group: WORKFLOW, title: 'Workflows', label: 'Workflow' },
]

export const WIRE_GROUPS = inGroups(WIRES, WIRE_SECTIONS.map((s) => [s.group, s.title]))
  .map((item, i) => ({ ...item, anchor: `wire-${WIRE_SECTIONS[i].group}` }))

export const JUMPS = [
  { id: 'how-it-works', label: 'How it works' },
  { id: 'what-it-does', label: 'Throwing' },
  { id: 'statuses', label: 'Statuses' },
  ...WIRE_SECTIONS.map((s) => ({ id: `wire-${s.group}`, label: s.label })),
  { id: 'good-to-know', label: 'Good to know' },
]

export const GOTCHAS: Gotcha[] = [
  { text: 'Pikku logs unregistered errors only. A registered one, a 5xx included, is not logged unless its status is in logWarningsForStatusCodes, so log the detail before you throw.' },
  { text: 'addError runs when its file is imported. Define the class and register it in the same file, and import that file wherever you throw it.' },
  { text: 'The status comes from addError alone. A function’s errors list does not change it.' },
  { text: 'A validation failure is UnprocessableContentError, a 422. Its message lists what failed; it has no payload.' },
  { text: 'An error that crosses a workflow step is rebuilt as a plain Error with the same message: its class and name are gone. The expected flag survives, so isExpectedError still works.' },
  { text: 'A queue worker’s errors option is not read by any queue runner in this version. To stop retries, call queue.discard.' },
  { text: 'Over a WebSocket the caller never sees the message you threw for a registered error, only the class’s registered one.' },
]

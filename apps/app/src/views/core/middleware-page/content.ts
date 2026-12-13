import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against @pikku/core 0.12.166 (middleware-runner, middleware/*, channel-middleware-runner,
   function/function-runner, wirings/http/http-runner, wirings/channel/*, wirings/agent/agent.types and agent-stream),
   the inspector's middleware resolution and the shop's generated HTTP meta (@pikku/cli 0.12.221), and by running the
   shop's middleware examples through @pikku/core's HTTP runner with global, route, tag, wiring and function
   middleware all registered. */

const WS = { to: '/wires/websocket', label: 'Read more about channels' }
const AGENTS = { to: '/wires/agent', label: 'Read more about agents' }
const ERRORS = { to: '/core/errors', label: 'Which error gives which status' }

/** One price change, wrapped layer by layer. */
export const STORY: DeckItem[] = [
  { name: 'Write one', gist: 'Before and after next()', title: 'Code before next() runs on the way in, code after it on the way out', text: 'responseTime notes the time, awaits next(), which runs every inner layer and the function, then logs how long that took and sets a header.', snippet: 'firstMiddleware', focus: ['await next()', 'logger.info'], main: true },
  { name: 'Its arguments', gist: 'services, wire, next', title: 'Three arguments, and only the shared services', text: 'The first is your singleton services: the logger, the database, the clients you built once. Services made for each call are not created yet when middleware runs. Destructure what you use, so the build knows.', snippet: 'middlewareSignature' },
  { name: 'Read the wire', gist: 'http, channel, queue…', title: 'The wire says how the call arrived', text: 'wire.http is there for a web request, wire.channel for a socket, wire.queue for a job and wire.scheduledTask for a cron run. One middleware can serve them all, or check for the one it needs.', snippet: 'transportAware', focus: ['if (wire.http)', 'if (wire.queue)'] },
  { name: 'Stop early', gist: 'Do not call next()', title: 'Leave next() out and the function never runs', text: 'conditionalCache answers a GET from its cache and returns. The inner layers and the function are skipped; what the middleware wrote is the response.', snippet: 'conditionalCache', focus: ['response.json(cached)', 'return'] },
  { name: 'Take options', gist: 'pikkuMiddlewareFactory', title: 'One definition, configured where it is used', text: 'A factory takes options and returns the middleware. rateLimit is used with a hundred requests a minute on /orders/* and twenty on the price route.', snippet: 'middlewareFactory', focus: ['pikkuMiddlewareFactory', "addHTTPMiddleware('/orders/*'"] },
  { name: 'Its place', gist: 'priority', title: 'Priority decides who is outermost', text: 'Give the object form a priority, from highest to lowest; medium is the default. The whole chain is sorted by it, so requestId runs first even when it is listed on the function. Equal priorities keep their order.', snippet: 'mw-priority', focus: ["priority: 'highest'"] },
  { name: 'Change an error', gist: 'try around next()', title: 'Catch what the function threw and throw something clearer', text: 'Whatever the inner layers throw comes out of next(). uniqueToConflict turns the database’s duplicate error, a 500, into a 409 the shop’s form can show.', snippet: 'mw-to-conflict', focus: ['await next()', 'throw new ConflictError'], more: ERRORS },
  { name: 'Wrong kind of call', gist: 'InvalidMiddlewareWireError', title: 'Refuse a call it cannot handle', text: 'A middleware that only makes sense for HTTP throws InvalidMiddlewareWireError when there is no wire.http. The call stops with a 500, so the mistake shows up the first time it runs.', snippet: 'cookieParser', focus: ['throw new InvalidMiddlewareWireError'] },
]

const PLACE = 'place'
const CHANNEL = 'channel'
const AGENT = 'agent'

const SET: DeckItem[] = [
  { group: PLACE, name: 'middleware on the function', title: 'Everywhere the function is called', text: 'HTTP, RPC, a queue, an agent’s tool call: it wraps them all. The innermost of the scopes.', snippet: 'functionMiddleware', focus: ['middleware:'] },
  { group: PLACE, name: 'middleware on a wiring', title: 'One way in', text: 'On wireHTTP, a channel, a queue worker or a cron task, it wraps that route or that worker only.', snippet: 'wa-http-wire-middleware', focus: ['middleware:'] },
  { group: PLACE, name: 'addHTTPMiddleware', title: 'Routes by pattern', text: 'Every HTTP route matching the pattern. Patterns are anchored: /orders matches /orders alone, /orders/* everything under it, * every route.', snippet: 'wa-http-global-pattern-middleware', focus: ['addHTTPMiddleware('] },
  { group: PLACE, name: 'addTagMiddleware', title: 'Anything carrying a tag', text: 'Any wiring or function tagged admin. Calling it again for the same tag adds to its list.', snippet: 'tagMiddleware', focus: ['addTagMiddleware('] },
  { group: PLACE, name: 'addGlobalMiddleware', title: 'Every call, whatever the wire', text: 'The outermost scope: HTTP, channels, queues, cron, MCP, CLI, workflows and agents.', snippet: 'tagMiddleware', focus: ['addGlobalMiddleware('] },
  { group: PLACE, name: 'the order', title: 'Outside in, then sorted by priority', text: 'Global, then the matching HTTP patterns in the order they were registered, then the wiring’s tags, the wiring’s own, the function’s tags and the function’s own. A middleware listed twice runs once.', snippet: 'middlewareOrder' },
  { group: CHANNEL, name: 'pikkuChannelMiddleware', title: 'Each message the server sends', text: 'It gets each event a channel’s function sends, and passes it on with next. Pass null to drop it, or an array to send several. It does not see what the client sends.', snippet: 'channelMiddleware', more: WS },
  { group: CHANNEL, name: 'pikkuChannelMiddlewareFactory', title: 'With options', text: 'Call the factory where you use it. A factory passed without calling it does nothing.', snippet: 'channelMiddlewareFactory' },
  { group: CHANNEL, name: 'addChannelMiddleware', title: 'Every channel with a tag', text: 'Calling it again for the same tag replaces the list rather than adding to it.', snippet: 'addChannelMiddleware', focus: ['addChannelMiddleware('] },
  { group: AGENT, name: 'modifyInput · modifyOutputStream', title: 'What the model reads and writes', text: 'modifyInput rewrites the messages and instructions before each turn. modifyOutputStream sees each streamed event and keeps its own state across them. modifyOutput rewrites a finished run, and does not run when the reply is streamed.', snippet: 'agentMiddleware', more: AGENTS },
  { group: AGENT, name: 'beforeToolCall · afterToolCall · onError', title: 'Around each tool the model calls', text: 'beforeToolCall may rewrite the arguments, afterToolCall may replace the result, afterStep watches each turn, and onError sees a failed turn without swallowing the error. Pass the hooks in an agent’s agentMiddleware.', snippet: 'mw-agent-tools', focus: ['beforeToolCall', 'afterToolCall', 'onError', 'agentMiddleware:'] },
]

export const SETTING_GROUPS = inGroups(SET, [
  [PLACE, 'Where it goes'],
  [CHANNEL, 'Channels'],
  [AGENT, 'Agents'],
])

export const JUMPS = [
  { id: 'how-it-works', label: 'How it works' },
  { id: 'what-it-does', label: 'Writing one' },
  { id: 'settings', label: 'Where it goes' },
  { id: 'good-to-know', label: 'Good to know' },
]

export const GOTCHAS: Gotcha[] = [
  { text: 'Middleware runs before the session check, the scopes and the input validation. That is what lets sign-in middleware set the session those checks read.' },
  { text: 'In the shop, Better Auth’s session middleware is global with priority lowest, so it runs innermost: middleware outside it does not see the session yet.' },
  { text: 'Priority sorts the whole chain, across scopes. A global middleware with priority lowest runs inside the function’s own.' },
  { text: 'middleware on wireChannel runs once, when the socket connects. For each message, put middleware on the onMessageWiring entry, or use channel middleware for what is sent.' },
  { text: 'A middleware that throws stops the call, and the error is answered like one the function threw.' },
]

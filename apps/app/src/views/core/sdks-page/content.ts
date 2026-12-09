import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const CLIENTS = { to: '/docs/pikku-cli/configuration#client-generation', label: 'Read more about generated clients' }
const RPC = { to: '/wires/rpc', label: 'Read more about the RPC client' }
const WS = { to: '/wires/websocket', label: 'Read more about channels' }
const SSE = { to: '/wires/http', label: 'Read more about server-sent events' }
const WORKFLOWS = { to: '/wires/workflow', label: 'Read more about workflows' }
const AGENTS = { to: '/docs/wiring/ai-agents', label: 'Read more about agents' }
const QUEUE = { to: '/wires/queue', label: 'Read more about the queue client' }

/** From the shop's getOrder to a checked call (@pikku/cli 0.12.221, .pikku/sdk/api/exposed in the shop template). */
export const STORY: DeckItem[] = [
  { name: 'Expose it', gist: 'expose: true', title: 'A function says it may be called from outside', text: 'getOrder sets expose: true, with a schema for what it takes and what it returns. Only exposed functions go into the client; the rest stay callable from your own functions and nowhere else.', snippet: 'getOrder', focus: ['expose: true', 'input:', 'output:'], more: RPC },
  { name: 'Generate', gist: 'pikku all', title: 'pikku all writes the clients', text: 'For each backend, pikku all writes a fetch client, an RPC client, WebSocket, realtime and queue clients and React Query hooks into .pikku/sdk/api/exposed, beside maps of every route, exposed function, channel, queue, workflow and agent with their input and output types. You never edit them; the next run writes them again.', snippet: 'cmd-sdk', more: CLIENTS },
  { name: 'Call it', gist: 'By name, typed both ways', title: 'Call it by name and get its output back', text: 'invoke looks getOrder up in the map: the input must be an orderId, and what comes back has the status and total the function’s output schema promises.', snippet: 'sdk-rpc', focus: ['invoke(\'getOrder\', { orderId })', 'console.log'], main: true, more: RPC },
  { name: 'Get it wrong', gist: 'It does not compile', title: 'A wrong name or a wrong field fails the build', text: 'There is no getOrders, and getOrder has no id field, so both calls are compile errors. The template keeps them as @ts-expect-error lines: if the types ever let them through, its own type check fails.', snippet: 'sdk-rpc', focus: ['@ts-expect-error', ['getOrders\', { orderId })', 'id: orderId']] },
  { name: 'In React', gist: 'One provider', title: 'Hand the client to React once', text: 'createPikku takes the generated fetch and RPC classes and PikkuProvider passes them to every component.', snippet: 'co-react-provider' },
  { name: 'Hooks', gist: 'Typed against the same map', title: 'Then load and change data with hooks', text: 'usePikkuQuery and usePikkuMutation take a function name and are typed from the same map, so order.data has getOrder’s output and cancel.mutate wants cancelOrder’s input. A misspelt name fails here too.', snippet: 'sdk-react', focus: ['usePikkuQuery(\'getOrder\'', 'usePikkuMutation', '@ts-expect-error', 'usePikkuQuery(\'getOrders\''] },
  { name: 'Name its types', gist: 'RPCInput, RPCOutput', title: 'Name a type without writing it again', text: 'The typesFile in pikku.config.json gives the app RPCInput and RPCOutput, so a component can name one line of an order from the function’s own schema instead of declaring a second copy that drifts.', snippet: 'sdk-types', more: CLIENTS },
  { name: 'Change it', gist: 'The app breaks first', title: 'Change the function, and every stale call stops compiling', text: 'Rename orderId on the server and run pikku all again. Every call that still passes orderId, in the app, a script or another service, is now a type error, found before anyone opens the page.' },
]

const HTTP = 'http'
const CALL = 'rpc'
const HOOKS = 'react'
const SOCKET = 'websocket'
const STREAM = 'sse'
const RUNS = 'runs'
const QUEUES = 'queues'
const EVENTS = 'events'

/** Each generated client, what it checks and what it does not (pikku-*.gen.ts in .pikku/sdk/api/exposed). */
export const KINDS: DeckItem[] = [
  { group: HTTP, name: 'get / post / patch / delete', title: 'Call a route as it is wired', text: 'PikkuFetch takes the route with its :params, and the input fills the path, query and body. Route, method, input and output all come from the route map.', snippet: 'sdk-fetch', focus: ['http.get(\'/orders/:orderId\'', 'http.post'] },
  { group: HTTP, name: 'the wrong method', title: 'A route only answers its own methods', text: 'The cancel route is wired for POST, so a GET to it does not compile.', snippet: 'sdk-fetch', focus: ['@ts-expect-error', 'http.get(\'/orders/:orderId/cancel\''] },
  { group: CALL, name: 'invoke', title: 'Any exposed function, by name', text: 'Every call is a POST to /rpc/ and the function name. The name, the input and the output are typed; a function that takes nothing is called with its name alone.', snippet: 'sdk-rpc', focus: ['invoke(\'getOrder\'', 'console.log'], more: RPC },
  { group: CALL, name: 'errors', title: 'Failures carry the server’s status', text: 'A refused or failed call throws a PikkuFetchError with the status, the error’s name and its message. Which errors a function can throw is not in its type.', snippet: 'ft-rpc-client-error', more: RPC },
  { group: HOOKS, name: 'usePikkuQuery / usePikkuMutation', title: 'React Query, keyed by function', text: 'The query key is the name and the input, and the data and variables are typed from the map. usePikkuInfiniteQuery pages through any function whose output has a nextCursor.', snippet: 'sdk-react', focus: ['usePikkuQuery(\'getOrder\'', 'usePikkuMutation'] },
  { group: HOOKS, name: 'usePikkuRPC · usePikkuFetch', title: 'One call from an event handler', text: 'usePikkuRPC returns the RPC client and usePikkuFetch the fetch client, for a call that is not data to render. For data on screen use the query hooks, which cache and de-duplicate.' },
  { group: HOOKS, name: 'usePikkuAgent · usePikkuWorkflow', title: 'One agent or workflow by name', text: 'usePikkuAgent(name) gives run, stream and approve for that agent, and usePikkuWorkflow(name) gives start, run and status for that workflow.' },
  { group: HOOKS, name: 'usePikkuRealtime', title: 'Events, SSE and channels', text: 'Needs the realtime class as the third argument to createPikku. Leave it out and there is nothing for the hook to use.' },
  { group: HOOKS, name: 'usePikkuFeatureFlags · usePikkuAnalytics', title: 'Flags and product events', text: 'createPikku does not make these clients. Add a feature flag or analytics client to the instance before handing it to PikkuProvider, or the hooks throw.' },
  { group: HOOKS, name: 'useStartWorkflow', title: 'Start a workflow from a button', text: 'useStartWorkflow and useRunWorkflow take a workflow name and its input. useWorkflowStatus reads a run, with the same status shape for every workflow.', snippet: 'sdk-react', focus: ['useStartWorkflow', 'refund.mutate'], more: WORKFLOWS },
  { group: HOOKS, name: 'RPCInput / RPCOutput', title: 'Types for forms and rows', text: 'Written to the typesFile you name in pikku.config.json, so the app can name a function’s input or output without importing backend code.', snippet: 'sdk-types', more: CLIENTS },
  { group: SOCKET, name: 'send', title: 'Messages checked per channel and action', text: 'PikkuWebSocket takes the channel’s name. The route key and each action under it come from the channel map, and so does the input each action takes.', snippet: 'sdk-websocket', focus: ['PikkuWebSocket<', 'getRoute', 'orders.send(\'subscribe\', { orderId })'], more: WS },
  { group: SOCKET, name: 'the wrong action', title: 'An action the channel lacks fails', text: 'order-status has one action, subscribe, so unsubscribe does not compile, and neither does subscribe without an orderId.', snippet: 'sdk-websocket', focus: ['@ts-expect-error', ['unsubscribe', 'order: orderId']] },
  { group: SOCKET, name: 'what arrives', title: 'Pushed events are not typed', text: 'The subscribe action joins the socket to an order’s topic, and the server publishes to it with eventHub.publish, which takes any data. Those events reach the socket-wide subscribe callback, typed as never for this channel, so give them a type yourself. A reply to an action is typed as that action’s output.', snippet: 'sdk-events', focus: ['publish(`order:'], more: WS },
  { group: STREAM, name: 'subscribeToSSE', title: 'A stream you type yourself', text: 'PikkuRealtime opens any route wired with sse: true. The path is a plain string and each event is the type you pass in: nothing in the generated code ties either to the server. The workflow and agent streams use the same transport.', snippet: 'sdk-sse', more: SSE },
  { group: RUNS, name: 'startWorkflow', title: 'Start a workflow by name', text: 'The name and the input are checked against the workflow map, so refundWorkflow without a reason fails. workflowStatus returns the same status, output and error fields for every workflow, with output as unknown.', snippet: 'sdk-workflow', more: WORKFLOWS },
  { group: RUNS, name: 'agent.run', title: 'Ask an agent', text: 'The agent’s name and its answer are typed: shopAssistant answers with a string, and an agent that does not exist fails. The message, thread and resource are the same for every agent.', snippet: 'sdk-agent', focus: ['agent.run(\'shopAssistant\'', 'toUpperCase', '@ts-expect-error', 'helpDesk'], more: AGENTS },
  { group: RUNS, name: 'agent.stream', title: 'Stream an agent’s reply', text: 'Yields AG-UI events as the agent works. The events are the same type for every agent; agent.approve answers a run waiting on a tool call.', snippet: 'ft-rpc-client-agent', more: AGENTS },
  { group: QUEUES, name: 'PikkuQueue', title: 'A typed producer, on a server', text: 'PikkuQueue wraps a queue service, so it runs in your functions, a worker or another service that can reach the queue; there is no browser client. Queue names and job payloads come from the queue map, so a queue no worker reads, or a job without its userId, fails.', snippet: 'sdk-queue', focus: ['new PikkuQueue', 'queues.add(\'send-order-confirmation\', data)', '@ts-expect-error', ['send-receipt\', data)', 'orderId: data.orderId']], more: QUEUE },
  { group: QUEUES, name: 'queueService.add', title: 'The plain service is not checked', text: 'Inside a function, services.queueService takes any queue name and any payload. Wrap it in PikkuQueue to have both checked.', snippet: 'sdk-queue', focus: ['the plain service', 'queueService!.add'] },
  { group: EVENTS, name: 'eventHub.publish', title: 'Events are checked when they run', text: 'eventHub.publish takes a topic as a string and data as unknown, so a misspelt topic compiles. At run time the event hub refuses a topic no subscribe function can return. There is no typed client for events.', snippet: 'sdk-events', more: WS },
]

/** One entry per kind of call: its heading on the page, its short name in the jump bar. */
const KIND_SECTIONS = [
  { group: HTTP, title: 'HTTP routes', label: 'HTTP' },
  { group: CALL, title: 'RPC', label: 'RPC' },
  { group: HOOKS, title: 'React hooks', label: 'React' },
  { group: SOCKET, title: 'WebSocket channels', label: 'WebSocket' },
  { group: STREAM, title: 'Server-sent events', label: 'SSE' },
  { group: RUNS, title: 'Workflows and agents', label: 'Workflows & agents' },
  { group: QUEUES, title: 'Queues, server only', label: 'Queues' },
  { group: EVENTS, title: 'Events, server only', label: 'Events' },
]

export const KIND_GROUPS = inGroups(KINDS, KIND_SECTIONS.map((s) => [s.group, s.title]))
  .map((item, i) => ({ ...item, anchor: `client-${KIND_SECTIONS[i].group}` }))

export const JUMPS = [
  { id: 'how-it-works', label: 'How it works' },
  ...KIND_SECTIONS.map((s) => ({ id: `client-${s.group}`, label: s.label })),
]

export const GOTCHAS: Gotcha[] = [
  { text: 'Hooks throw outside PikkuProvider. Build the instance once, at the app root.' },
  { text: 'The query hooks need @tanstack/react-query and @pikku/react in the app. pikku all writes the React Query file only when both resolve from the folder that will hold it.' },
  { text: 'The clients turn fully-zoned ISO-8601 strings, such as 2026-03-14T08:12:00Z, into Date objects, and leave every other string as the server sent it. So a field’s type at run time follows its value, not its schema: format dates with a library that takes a Date or a string before you render them. A Date as a React child throws.' },
  { text: 'usePikkuInfiniteQuery is only offered for a function whose output has a nextCursor. pikkuListFunc builds that shape, but any function with a nextCursor in its output qualifies.' },
]

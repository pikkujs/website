import type { StoryItem } from '@/components/Story/ScrollStory'
import type { Limit } from '@/components/Story/Limits'

const CHANNELS = { to: '/docs/wiring/channels', label: 'Read more about channels' }
const ROUTES = { to: '/docs/wiring/channels/channel-route', label: 'Read more about channel routes' }
const CLIENT = { to: '/docs/wiring/channels/websocket-client', label: 'Read more about the WebSocket client' }
const SSE = { to: '/docs/wiring/http/server-sent-events', label: 'Read more about server-sent events' }
const SESSIONS = { to: '/docs/core-features/user-sessions', label: 'Read more about auth and sessions' }
const PERMISSIONS = { to: '/docs/core-features/permission-guards', label: 'Read more about permissions' }
const MIDDLEWARE = { to: '/docs/core-features/middleware', label: 'Read more about middleware' }

/**
 * One WebSocket connection, in the order @pikku/core handles it: local-channel-runner (upgrade, openChannel,
 * onConnect), channel-handler (routing, auth, subscribe functions), event-hub (distributor, relay, sweeper).
 */
export const STORY: StoryItem[] = [
  { name: 'Upgrade', gist: 'Middleware sees the request first', title: 'The socket asks to be let in', text: 'A WebSocket starts life as an HTTP request. Before it is accepted, your app-wide * middleware and any channel upgrade middleware run against that request. That is where a cookie or a token becomes a session, the same way it does for a route.', more: SESSIONS },
  { name: 'Channel', gist: 'The path picks one', title: 'The path picks a channel', text: 'The path picks one wired channel: the shop opens /orders/status. No match is a 404. The query and path parameters are checked against the channel’s input schema and kept as the connection’s opening data, readable by every function for as long as the socket stays open.', snippet: 'wb-channel-opening-data', more: ROUTES },
  { name: 'onConnect', gist: 'Its answer is the first message', title: 'The connect function runs once', text: 'If the channel has an onConnect function, it runs as the socket opens, and whatever it returns is sent as the first message. A throw is sent as an error message rather than dropping the socket.', snippet: 'wb-channel-lifecycle' },
  { name: 'A message', gist: 'Routed by a key in the payload', title: 'A message is routed by one of its keys', text: 'The shop’s channel routes on type: a message with type: "subscribe" goes to one function, type: "unsubscribe" to another. The routing key is taken out before the function sees the data, and put back on the reply so the client can match it. A message no route claims goes to onMessage, if there is one.', snippet: 'channelWiring', more: CHANNELS },
  { name: 'Session', gist: 'Needed unless it says otherwise', title: 'No session, no answer', text: 'A channel needs a session unless it says auth: false, and one action can open itself up on its own. A message that needs a session and arrives without one gets an Unauthorized reply and runs nothing. An open action such as authenticate can set the session, and every later message on that socket carries it.', snippet: 'wb-channel-authenticate', more: SESSIONS },
  { name: 'Your function', gist: 'Same checks as everywhere else', title: 'Then it runs like any other call', text: 'Middleware, permissions and input validation run as they would for HTTP or a queue. The function gets the channel too, so it can send as many messages as it likes before it returns, or close the socket.', snippet: 'wb-channel-send', main: true, more: PERMISSIONS },
  { name: 'Subscribe', gist: 'The server picks the topic', title: 'Asking to listen is a function too', text: 'To follow an order, the page calls a subscribe function. It runs every check above, and if it returns, its answer is the topic, such as order:o_1, and the socket is subscribed to it. The client never names a topic and is never told it. If the function throws, nothing is subscribed and the client gets an error message.', anchor: 'subscribe' },
  { name: 'Publish', gist: 'From any function, anywhere', title: 'Something changes, and a function says so', text: 'When the order ships, the function that ships it publishes { status: "shipped" } to order:o_1. It can be an HTTP handler, a queue worker or a workflow step: every function has the publisher. A topic has to match one a subscribe function can return, or the publish throws.', anchor: 'publish' },
  { name: 'Delivery', gist: 'To every socket on the topic', title: 'Everyone listening hears it', text: 'The event hub sends the event once to every socket and SSE stream subscribed to that topic on this server, and can skip the sender. With more than one server, a relay forwards it to the others, and each delivers to its own listeners.' },
  { name: 'Re-check', gist: 'Every minute, by default', title: 'Open subscriptions are checked again', text: 'A socket can stay open for hours, so every minute each subscribe function runs again with the caller’s current scopes. If it throws now, or names a different topic, the subscription is dropped, and a socket left with none is closed so the client reconnects and starts over.' },
  { name: 'onDisconnect', gist: 'Clean-up, best effort', title: 'The socket closes', text: 'However it closed, the onDisconnect function runs and the socket’s subscriptions go with it. Anything it returns goes nowhere. Treat it as best effort: on serverless hosts it can run more than once.' },
]

const CHANNEL = 'the channel'
const RUNS = 'what runs'
const AROUND = 'around every message'
const INSIDE = 'inside a function'
const HUB = 'the event hub'
const CLIENTS = 'on the client'

/** wireChannel and its neighbours (channel.types.ts, channel-handler.ts, event-hub/*, client-websocket, client-fetch). */
export const PROPERTIES: StoryItem[] = [
  { group: CHANNEL, name: 'name', title: 'Name it', text: 'Unique in the project. It is how the generated client and pikku meta refer to the channel.', snippet: 'wb-channel-lifecycle-wiring' },
  { group: CHANNEL, name: 'route', title: 'Give it a path', text: 'The path a client opens the socket on. Path parameters and the query string become the opening data.', snippet: 'wb-channel-opening-data', more: ROUTES },
  { group: CHANNEL, name: 'auth', title: 'Open or closed', text: 'Defaults to true. A single action can override it with its own auth, which is how a closed channel offers an open authenticate action.', snippet: 'wb-channel-authenticate-wiring', more: SESSIONS },
  { group: CHANNEL, name: 'binary', title: 'Carry raw bytes', text: 'Lets the channel take binary frames. They go to onBinaryMessage instead of onMessage, and text frames are still read as JSON.' },
  { group: CHANNEL, name: 'tags', title: 'Choose what goes in a build', text: 'Filters the channel in or out of a build. It has no effect at runtime.' },
  { group: RUNS, name: 'onConnect', title: 'When a socket opens', text: 'Runs once, before any message. What it returns is sent as the first message.', snippet: 'wb-channel-lifecycle' },
  { group: RUNS, name: 'onMessageWiring', title: 'Many actions on one socket', text: 'Routes by a field in the payload: the outer key is the field, the inner keys its values. Each action can carry its own auth and middleware.', snippet: 'channelWiring', more: CHANNELS },
  { group: RUNS, name: 'onMessage', title: 'Everything else', text: 'Takes any message no action claimed. Without it, an unrouted message is logged and dropped.' },
  { group: RUNS, name: 'onDisconnect', title: 'When it closes', text: 'Runs once the socket has closed, however it closed. Nothing it returns reaches the client.', snippet: 'wb-channel-lifecycle' },
  { group: AROUND, name: 'middleware', title: 'Wrap the connection', text: 'Runs on connect, where the session is set up, not on every message.', more: MIDDLEWARE },
  { group: AROUND, name: 'channelMiddleware', title: 'Wrap what is sent', text: 'Runs around each message the channel sends. It can change the message, drop it by passing null, or turn it into several.', snippet: 'channelMiddleware', more: MIDDLEWARE },
  { group: AROUND, name: 'addChannelMiddleware', title: 'Middleware by tag', text: 'Applies channel middleware to every channel with a given tag.', snippet: 'addChannelMiddleware' },
  { group: INSIDE, name: 'channel.send', title: 'Talk back', text: 'Sends to this socket, as often as the function likes. The message is type-checked against the function’s output.', snippet: 'wb-channel-send' },
  { group: INSIDE, name: 'channel.close', title: 'Hang up', text: 'Closes the socket from the server side.', snippet: 'co-wire-channel' },
  { group: INSIDE, name: 'setState', title: 'Remember things per socket', text: 'Scratch data for one connection, cleared when it closes. On serverless hosts it is kept in a channel store between invocations. It is not the session: one person can hold several sockets.' },
  { group: INSIDE, name: 'setSession', title: 'Sign the socket in', text: 'Sets the session for this connection, so every later message on it is signed in.', snippet: 'wb-channel-authenticate', more: SESSIONS },
  { group: INSIDE, name: 'channel.remote', title: 'Ask the other end', text: 'Calls a function the connected peer answers and waits for the reply. The peer only answers names it lists, and can ask a person to approve first.', snippet: 'remoteChannelFunc' },
  { group: HUB, name: 'pikkuSubscribeFunc', title: 'Decide who may listen', text: 'Its body returns the topic the caller may follow, after the usual session, scope and permission checks. Wire it as an sse: true GET route or as a channel action. On a route it runs before the stream opens, so a refusal is a real 401 or 403.', more: PERMISSIONS },
  { group: HUB, name: 'eventHub.publish', title: 'Tell everyone listening', text: 'Every function gets the publisher, and only the publisher. Pass a channel id as except to skip the sender. The data is sent as JSON.' },
  { group: HUB, name: 'eventHubRegistry', title: 'Share events between servers', text: 'Where a relay is added, with the topics it carries. The one in the box uses Postgres LISTEN and NOTIFY.' },
  { group: HUB, name: 'subscriptionRecheckMs', title: 'How stale a listener may get', text: 'How often open subscriptions are checked again. One minute by default; 0 turns it off.' },
  { group: HUB, name: 'maxSubscriptionLifetime', title: 'An end date for unknown sessions', text: 'A session whose scopes cannot be read again ends after this long, one hour by default, and the client reconnects.' },
  { group: HUB, name: 'sseHeartbeatMs', title: 'Keep a quiet stream alive', text: 'An open SSE stream gets a comment line every five seconds by default, so a proxy or Bun does not close it for being idle.' },
  { group: CLIENTS, name: 'PikkuWebSocket', title: 'A typed socket', text: 'Generated from your channels. It wraps a plain WebSocket, in the browser or in Node, and types what you send and receive for each action.', more: CLIENT },
  { group: CLIENTS, name: 'subscribeToSSE', title: 'Listen without a socket', text: 'Opens an SSE stream with fetch, so it sends the same auth header as your other calls, and hands you each event as JSON. Call close() to stop.', snippet: 'wa-fetch-subscribe-sse', more: SSE },
]

/** Known limits, stated plainly. Sources: decisions an-sse-stream-that-needs-the-event-hub-needs-a-server-target, one-delivery-backend-per-channel-relays-never-deliver, open-subscriptions-are-rechecked-by-rerunning, serverless-channel-disconnect-must-tolerate-a-missing-channel; azure-functions handler-factories. */
export const LIMITS: Limit[] = [
  { text: 'Published events reach listeners only on a long-running server: Node (Express, Fastify or the ws handler), uWebSockets or Bun. pikku dev, pikku serve and standalone builds set the event hub up for you.' },
  { text: 'AWS Lambda and Cloudflare hold WebSockets (through API Gateway and Durable Objects) and a function can answer on its own socket, but they have no event hub yet, so a publish does not reach anyone there. An SSE route on them streams only what its own function writes.', to: '/docs/runtimes/aws-lambda' },
  { text: 'Azure Functions has no WebSocket channels yet.', to: '/docs/runtimes/azure-functions' },
  { text: 'Across several servers you need a relay. The one in the box uses Postgres NOTIFY, which refuses events of 8000 bytes or more; a relay failure never fails the publish, and local listeners still get it.' },
  { text: 'A session made by mapSession or mapKey cannot be re-checked, so its subscriptions end after an hour and the client has to reconnect.', to: '/docs/core-features/user-sessions' },
  { text: 'onDisconnect is best effort. On serverless hosts it can run more than once for one socket, so make it safe to repeat.' },
]

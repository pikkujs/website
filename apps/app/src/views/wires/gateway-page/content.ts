import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const SESSIONS = { to: '/core/security', label: 'Read more about auth and sessions' }
const MIDDLEWARE = { to: '/core/middleware', label: 'Read more about middleware' }



/** A webhook message, in the order @pikku/core handles it (gateway-runner.ts createWebhookPostHandler). */
export const STORY: DeckItem[] = [
  { name: 'Routes', gist: 'Mounted by the wiring', title: 'The wiring mounts the routes', text: 'A webhook gateway at /webhooks/slack gets a POST route, and a GET route too when its adapter can verify the platform or is built by a factory. A WebSocket gateway gets a channel instead, and a listener gets nothing. The routes themselves are open, because the platform has no session to send.', snippet: 'ft-gateway-slack', focus: ['route:'] },
  { name: 'Adapter', gist: 'Built once, on first use', title: 'The adapter is made ready', text: 'An adapter can be an object, or a factory that gets your services, for one that needs a token from your secrets. A factory is called once, on the first message, and kept.', snippet: 'wb-gateway-adapter-factory' },
  { name: 'Verify', gist: 'URL checks and signatures', title: 'The platform is checked', text: 'When the adapter can verify, it looks at the request first. A URL check, such as Slack’s url_verification, is answered with the challenge and goes no further. A GET that fails the check is a 401. The Slack adapter also checks the request signature, and refuses any request that fails it.', snippet: 'ft-gateway-verify' },
  { name: 'Parse', gist: 'Into one shape', title: 'The message is put in one shape', text: 'The adapter turns the platform’s payload into the same message every handler sees: who sent it, the text, any attachments, and the raw event for anything else. An event that is not a message, such as a delivery receipt or a bot’s own post, parses to nothing and is acknowledged without running anything.', snippet: 'gatewayAdapter' },
  { name: 'wire.gateway', gist: 'Who, where, and a way back', title: 'The conversation is put on the wire', text: 'Middleware and the handler can read the gateway’s name, the platform, the sender, and a send function that answers that sender directly.', snippet: 'ft-gateway-wire', focus: ['gateway!', 'send('] },
  { name: 'Middleware', gist: 'Before the checks', title: 'Gateway middleware runs', text: 'The gateway’s middleware wraps every message and runs before the function’s checks, so it can verify a signature, limit a chatty sender, or look the sender up and sign them in. It can also answer and stop there.', more: MIDDLEWARE, snippet: 'wb-gateway-middleware' },
  { name: 'Checks', gist: 'Like any other call', title: 'Then it is checked like any call', text: 'The message is the handler’s input. Its permissions and its own middleware run. A handler that needs a session refuses to run unless middleware signed the sender in; a sessionless handler runs as it is, unless the gateway says auth: true.', more: SESSIONS, snippet: 'ft-gateway-wiring', focus: ['auth: false'] },
  { name: 'Your function', gist: 'Reads one message', title: 'The handler runs', text: 'handleChatMessage reads text and senderId and never knows which platform they came from. The same function can sit behind Slack, a web chat and a listener at once.', snippet: 'wb-gateway-handler', main: true },
  { name: 'Reply', gist: 'Back the way it came', title: 'The reply goes back', text: 'If the handler returns text, rich content or attachments, the adapter sends it to the sender. On a WebSocket gateway it goes back over the socket. Return nothing to stay quiet, or call send yourself to answer more than once.', snippet: 'ft-gateway-reply' },
]

const WIRING = 'the gateway'
const ADAPTER = 'the adapter'
const HANDLER = 'in the handler'
const RUN = 'running it'
const SLACK = 'the Slack adapter'

/** wireGateway, GatewayAdapter and the services (gateway.types.ts, gateway-runner.ts, local-gateway-service.ts). */
export const PROPERTIES: DeckItem[] = [
  { group: WIRING, name: 'name', title: 'Name the gateway', text: 'Unique across the project. It names the gateway in logs and in wire.gateway.', snippet: 'ft-gateway-wiring', focus: ['name:'] },
  { group: WIRING, name: 'type', title: 'Pick the transport', text: 'webhook, websocket or listener: who opens the connection, and whether there is a route.', snippet: 'gatewayWebsocket' },
  { group: WIRING, name: 'websocket and listener', title: 'A socket, or a connection out', text: 'A websocket gateway is a channel at your route, and replies go back over the same socket. A listener has no route: you connect out to the platform, and the gateway service opens and closes that connection.', snippet: 'wb-gateway-listener' },
  { group: WIRING, name: 'route', title: 'Give it a path', text: 'Required for webhook and websocket gateways. A listener has none.', snippet: 'wb-gateway-webhook' },
  { group: WIRING, name: 'adapter', title: 'Speak the platform', text: 'An adapter object, or a factory that builds one from your services.', snippet: 'wb-gateway-adapter-factory' },
  { group: WIRING, name: 'func', title: 'The handler', text: 'Runs once per message, with the message in one shape as its input.', snippet: 'wb-gateway-handler' },
  { group: WIRING, name: 'middleware', title: 'Wrap every message', text: 'Runs before the handler’s checks, so it can establish the session they look for.', more: MIDDLEWARE, snippet: 'ft-gateway-wiring', focus: ['middleware:'] },
  { group: WIRING, name: 'auth', title: 'Ask for a session', text: 'Left unset, the handler’s own auth decides, and a handler wired here is treated as sessionless unless it was written as one that needs a session.', more: SESSIONS, snippet: 'ft-gateway-wiring', focus: ['auth:'] },
  { group: WIRING, name: 'platform', title: 'Note the platform', text: 'Which service this speaks to, kept in the generated metadata. At runtime, wire.gateway.platform comes from the adapter’s name.', snippet: 'ft-gateway-wiring', focus: ['platform:'] },
  { group: WIRING, name: 'tags', title: 'Choose what goes in a build', text: 'Filters the gateway in or out of a build. It has no effect at runtime.', snippet: 'ft-gateway-wiring', focus: ['tags:'] },
  { group: ADAPTER, name: 'GatewayInboundMessage', title: 'What parse returns', text: 'Who sent it, the text, and the platform’s own event as raw. Attachments and metadata are optional; an attachment has a type, and a url or the bytes in data, with a mimeType and filename.', snippet: 'api-gateway-inbound' },
  { group: ADAPTER, name: 'parse', title: 'Read a platform event', text: 'Turns the raw event into the one message shape, or returns null to ignore it.', snippet: 'gatewayAdapter' },
  { group: ADAPTER, name: 'send', title: 'Answer a sender', text: 'Delivers a reply to the sender a message came from.', snippet: 'gatewayAdapter' },
  { group: ADAPTER, name: 'verifyWebhook', title: 'Pass the platform’s checks', text: 'Optional. Answers URL checks and confirms the request came from the platform. A GET that fails it is a 401.', snippet: 'ft-gateway-verify' },
  { group: ADAPTER, name: 'init and close', title: 'Open and close a listener', text: 'For listener gateways: init opens the connection and calls back for every event, close lets go.', snippet: 'gatewayAdapter' },
  { group: HANDLER, name: 'wire.gateway', title: 'Who and where', text: 'The gateway’s name, the platform, the sender, and send, for replying more than once or from middleware.', snippet: 'ft-gateway-wire', focus: ['gateway!', 'send('] },
  { group: HANDLER, name: 'GatewayOutboundMessage', title: 'What a reply can carry', text: 'Plain text, the platform’s own rich content such as Slack blocks, and attachments.', snippet: 'ft-gateway-reply', focus: ['text: \'Your', 'richContent', 'attachments'] },
  { group: RUN, name: 'LocalGatewayService', title: 'Start the listeners', text: 'Opens every listener gateway in this process and closes them on stop. You start it yourself.', snippet: 'wb-gateway-service' },
  { group: RUN, name: 'several gateways', title: 'One handler, many places', text: 'Wire the same function to as many gateways as you like.', snippet: 'wb-gateway-multiple' },
  { group: SLACK, name: 'SlackGatewayAdapter', title: 'One adapter for every workspace', text: 'Install @pikku/gateway-slack and @slack/web-api. It parses message and app_mention events, ignores bot messages so it cannot answer itself, maps Slack files to attachments and answers the url_verification challenge. Slack sends a team_id with every event, and tokenResolver turns it into that workspace’s bot token, or null, from wherever your install flow saved it. signingSecret is your app’s signing secret.', snippet: 'sl-adapter' },
  { group: SLACK, name: 'SlackGatewayHelper', title: 'Reply in the same thread', text: 'Build it from the inbound message and the adapter. send and sendText post to the message’s own workspace, channel and thread, and replyBlocks makes a Block Kit message. It also exposes teamId, channelId and threadTs. Post with send: the adapter’s own send has no channel to go to, so a message returned from the handler never reaches Slack.', snippet: 'sl-reply' },
  { group: SLACK, name: 'buildSlackInstallUrl · exchangeSlackOAuthCode', title: 'Let workspaces install it', text: 'Two plain HTTP routes. The first redirects to Slack’s consent screen with the scopes you ask for; RECOMMENDED_BOT_SCOPES is the usual set for a conversational bot: mentions, channel, group and direct message history, chat:write, commands and users:read. The second takes the code Slack sends back and exchanges it for the workspace’s bot token, so you can save it where tokenResolver looks.', snippet: 'sl-install' },
  { group: SLACK, name: 'parseSlashCommand · respondToSlashCommand', title: 'Answer slash commands', text: 'Slash commands are form posts to a route of their own, not Events API messages. parseSlashCommand splits the text into a subcommand and its arguments and carries the team, user, channel and response URL. Slack wants an answer within three seconds, so return one straight away, or acknowledge and use respondToSlashCommand later.', snippet: 'sl-slash' },
  { group: SLACK, name: 'verifySlackSignature', title: 'Check the routes the adapter does not own', text: 'The adapter checks the signature on its own webhook route. Slash command and install routes are plain HTTP, so check them in middleware: Slack signs the raw body with HMAC-SHA256, and a request more than five minutes old fails, which stops replays.', snippet: 'sl-signature', more: { to: '/core/middleware', label: 'Read more about middleware' } },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(PROPERTIES, [
  [WIRING, 'The gateway'],
  [ADAPTER, 'The adapter'],
  [HANDLER, 'In the handler'],
  [RUN, 'Running it'],
  [SLACK, 'The Slack adapter'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'Gateway routes are open. Check the platform’s signature in the adapter or in the gateway’s middleware; an adapter you write yourself does not do it for you.' },
  { text: 'Slack is the platform with a ready-made adapter (@pikku/gateway-slack). For another, you write parse and send, plus init and close for a listener.' },
  { text: 'With the Slack adapter, a message your handler returns is not posted. Its generic send has no channel to answer in, so use SlackGatewayHelper to post. Replies in a thread, rich blocks and interim messages all go through it.' },
  { text: 'The Slack adapter caches one Slack client per workspace. After rotating a token, call invalidateClient(teamId) on the adapter so the next send picks up the new one.' },
  { text: 'For an adapter built by a factory, Pikku cannot know whether it verifies webhooks until the factory first runs, so the GET route is always registered. If the adapter turns out to have no verifyWebhook, that route answers 404.' },
  { text: 'LocalGatewayService runs listeners in one process. A second instance connects every listener again.' },
  { text: 'send answers by sender id alone. Platforms that reply in threads need the context from the message, which the Slack helper holds.' },
  { text: 'A WebSocket gateway is a channel, so it needs a runtime that holds WebSocket connections.' },
]

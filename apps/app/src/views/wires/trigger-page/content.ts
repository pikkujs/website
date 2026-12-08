import type { StoryItem } from '@/components/Story/ScrollStory'
import type { Limit } from '@/components/Story/Limits'
import type { FlowStage } from '@/components/Story/Figure'

const DOCS = { to: '/docs/wiring/triggers', label: 'Read more about triggers' }
const SESSIONS = { to: '/docs/core-features/user-sessions', label: 'Read more about auth and sessions' }

/** The listening path, drawn: a source held open, firing the trigger by name. */
export const LISTEN: FlowStage[] = [
  { title: 'The service starts', lines: ['once, at boot', 'only sources with a trigger listening'] },
  { title: 'warehouseStockFeed', via: 'sets up', mono: true, lines: ["name: 'low-stock'", 'input: { threshold: 5 }'], chips: ['holds the subscription'] },
  { title: 'invoke(data)', via: 'an event', mono: true, lines: ["{ itemId: 'i_7', stock: 3 }"] },
  { title: 'onLowStock', via: 'by name', main: true },
]

/** The pushed path, drawn: a signed request queued for the trigger named <source>:<event>. */
export const PUSHED: FlowStage[] = [
  { title: 'The request', mono: true, lines: ['POST', '/webhooks', '/warehouse'] },
  { title: 'Signature', via: 'checked', lines: ['hmac over the raw body', 'unsigned with a body is a 401'] },
  { title: 'Events', via: 'received', mono: true, lines: ["'stock.low'"], chips: ['checked against its schema'] },
  { title: 'Queued', via: 'valid', lines: ['the sender is answered now'], chips: ['pikku-incoming-webhooks'] },
  { title: 'onLowStock', via: 'by name', main: true, mono: true, lines: ['warehouse:stock.low'] },
]

/** A listening trigger, in the order @pikku/core runs it (trigger-runner.ts, pikku-trigger-service.ts, in-memory-trigger-service.ts). */
export const STORY: StoryItem[] = [
  { name: 'Wire both halves', gist: 'Two wirings that share a name', title: 'The trigger and its source are wired apart', text: 'wireTrigger names the function to run. wireTriggerSource names the code that listens. They meet only by name, so the shop’s low-stock trigger can be fed by a warehouse feed today and a webhook tomorrow without touching onLowStock. A wiring whose metadata was not generated, usually because it shares a file with its function, is skipped with a warning.', snippet: 'wireTrigger', more: DOCS },
  { name: 'Service starts', gist: 'Every source with a trigger', title: 'The trigger service starts the sources', text: 'Nothing listens until a trigger service starts. The built-in one walks every source, skips any with no trigger of the same name, and sets up the rest. A source that fails to start is logged, and the others carry on.' },
  { name: 'Source subscribes', gist: 'Runs once, not once per event', title: 'The source sets up its subscription', text: 'A source runs once, with the input from its wiring, such as a stock threshold. It gets singleton services only: no session and no request, because it outlives every event it will see. It subscribes to whatever it watches and hands back a teardown.' },
  { name: 'Event fires', gist: 'wire.trigger.invoke(data)', title: 'Something happens, and the source fires', text: 'Each time the warehouse reports stock, the source calls invoke with the event data. It can also name the user the event belongs to, kept apart from the data so nothing in a payload can set it. An empty or non-string user is a bug in the source, so that event is dropped and logged.', more: SESSIONS },
  { name: 'Your function', gist: 'Called like any other call', title: 'onLowStock runs', text: 'The trigger’s function is called through RPC with the event as its input, with one trace per event. Its input schema, permissions and middleware run as they would anywhere else. With no user named, it runs with no session, so a trigger function is usually sessionless, like onLowStock.', snippet: 'lowStockTrigger', main: true },
  { name: 'Errors', gist: 'Logged, not retried', title: 'A failure is logged', text: 'If the function throws, the error is logged with the trigger’s name and the source keeps listening. Nothing retries a listened event. A webhook source works differently: its events go through a queue, and a failing trigger is retried there.' },
  { name: 'Stop', gist: 'Each teardown runs', title: 'On shutdown, every source lets go', text: 'Stopping the service runs each source’s teardown, so connections close and timers clear. A teardown that throws is logged and the rest still run.' },
]

const TRIGGER = 'the trigger'
const SOURCE = 'a listening source'
const WEBHOOK = 'a webhook source'
const RUN = 'running it'

/** wireTrigger, wireTriggerSource, wireTriggerWebhookSource and the services (trigger.types.ts, webhook-source.types.ts). */
export const PROPERTIES: StoryItem[] = [
  { group: TRIGGER, name: 'name', title: 'The name a source fires', text: 'The contract between the two halves. A source fires the trigger with the same name. For a webhook source, the name is the source and the event joined by a colon, such as warehouse:stock.low.', snippet: 'wireTrigger' },
  { group: TRIGGER, name: 'func', title: 'The function to run', text: 'Runs once per event, with the event data as its input.', snippet: 'lowStockTrigger' },
  { group: TRIGGER, name: 'description', title: 'Say what firing means', text: 'For whoever reads the wiring later. It has no effect at runtime.' },
  { group: TRIGGER, name: 'tags', title: 'Choose what goes in a build', text: 'Filters the trigger in or out of a build. It has no effect at runtime.' },
  { group: SOURCE, name: 'name', title: 'Which trigger it fires', text: 'Must match a wireTrigger. Two sources with the same name throw at startup.' },
  { group: SOURCE, name: 'func', title: 'The code that listens', text: 'A trigger function: it subscribes, calls invoke for each event, and returns a teardown. Give it input and output schemas to type its config and its events.' },
  { group: SOURCE, name: 'input', title: 'Its config', text: 'Handed to the source when it starts. Required when the source declares an input type.' },
  { group: SOURCE, name: 'pikkuUserId', title: 'Run the target as a user', text: 'A second argument to invoke. The target then runs as that user, with their stored session and credentials. Pass only a user the source established itself, never one read out of the event.', more: SESSIONS },
  { group: WEBHOOK, name: 'route', title: 'Where it is posted to', text: 'Defaults to /webhooks/ and the source name. A method list covers providers that check the URL with a GET and deliver with a POST. A HEAD request is answered with a 200.' },
  { group: WEBHOOK, name: 'verify', title: 'Refuse unsigned requests', text: 'An HMAC over the raw body, a shared token in a header, a public-key signature, or your own check. A request with a body that fails is a 401, and so is one when no secret is set. Declaring it declares the credential that holds the secret.' },
  { group: WEBHOOK, name: 'events', title: 'What it can produce', text: 'A schema per event. An event that fails its schema is logged and dropped. Events no trigger listens for are answered and dropped, so the provider does not retry them.' },
  { group: WEBHOOK, name: 'receive', title: 'Turn a request into events', text: 'Gets the request exactly as it arrived and returns its events. Leave it out and the JSON body is one event for the trigger named after the source.' },
  { group: WEBHOOK, name: 'check, setup, teardown', title: 'Register with the provider', text: 'Optional steps that check, create and remove the provider’s registration for this deployment’s URL. pikku webhooks status, setup and teardown run them. With no setup, you get instructions to register the URL by hand.' },
  { group: RUN, name: 'InMemoryTriggerService', title: 'Start the listening sources', text: 'Starts every source that has a trigger, in this process, and tears them down on stop. A standalone build starts it when it boots.' },
  { group: RUN, name: 'incomingWebhookService', title: 'Queue what webhooks deliver', text: 'Puts each verified event on the pikku-incoming-webhooks queue. When an event carries an id, the job id is built from it, so queues that honour job ids drop a redelivery.' },
  { group: RUN, name: 'triggerSourceStore', title: 'Turn webhook sources on and off', text: 'Optional. With a store, a webhook source answers 404 until it is enabled, and enabling it registers it with the provider.' },
]

/** Known limits, stated plainly. */
export const LIMITS: Limit[] = [
  { text: 'The built-in trigger service runs in one process. Start it on a second instance and every source subscribes twice, so every event runs twice.' },
  { text: 'A source with no trigger of the same name is skipped, and a trigger with no source never fires. Both are logged, not errors.' },
  { text: 'A listened event that fails is logged, not retried. Use a webhook source, or have the function put the work on a queue, when it has to happen.', to: '/docs/wiring/queue' },
  { text: 'A trigger function runs with no session unless the source names a user, so a function that needs one will refuse the call.', to: '/docs/core-features/user-sessions' },
  { text: 'The built-in service calls functions. To start a workflow from an event, have the trigger’s function start it.', to: '/docs/wiring/workflows' },
  { text: 'A webhook source with events to deliver needs an incomingWebhookService to queue them; without one the request fails.' },
]

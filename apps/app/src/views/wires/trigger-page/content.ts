import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const SESSIONS = { to: '/docs/core-features/user-sessions', label: 'Read more about auth and sessions' }



/** A listening trigger, in the order @pikku/core runs it (trigger-runner.ts, pikku-trigger-service.ts, in-memory-trigger-service.ts). */
export const STORY: DeckItem[] = [
  { name: 'Wire both halves', gist: 'Two wirings that share a name', title: 'The trigger and its source are wired apart', text: 'wireTrigger names the function to run. wireTriggerSource names the code that listens. They meet only by name, so what feeds low-stock can change without touching onLowStock. A wiring whose metadata was not generated, usually because it shares a file with its function, is skipped with a warning.', snippet: 'wireTrigger' },
  { name: 'Service starts', gist: 'Every source with a trigger', title: 'The trigger service starts the sources', text: 'Nothing listens until a trigger service starts. The built-in one walks every source, skips any with no trigger of the same name, and sets up the rest. A source that fails to start is logged, and the others carry on.', snippet: 'api-trigger-service', focus: ['start()'] },
  { name: 'Source subscribes', gist: 'Runs once, not once per event', title: 'The source sets up its subscription', text: 'A source runs once, with the input from its wiring, such as a stock threshold. It gets singleton services only: no session and no request, because it outlives every event it will see. It subscribes to whatever it watches and hands back a teardown.', snippet: 'ft-trigger-source' },
  { name: 'Event fires', gist: 'wire.trigger.invoke(data)', title: 'Something happens, and the source fires', text: 'Each time the warehouse reports stock, the source calls invoke with the event data. It can also name the user the event belongs to, kept apart from the data so nothing in a payload can set it. An empty or non-string user is a bug in the source, so that event is dropped and logged.', more: SESSIONS, snippet: 'ft-trigger-source', focus: ['trigger.invoke'] },
  { name: 'Your function', gist: 'Called like any other call', title: 'onLowStock runs', text: 'The trigger’s function is called through RPC with the event as its input, with one trace per event. Its input schema, permissions and middleware run as they would anywhere else. With no user named, it runs with no session, so a trigger function is usually sessionless, like onLowStock.', snippet: 'lowStockTrigger', main: true },
  { name: 'Errors', gist: 'Logged, not retried', title: 'A failure is logged', text: 'If the function throws, the error is logged with the trigger’s name and the source keeps listening. Nothing retries a listened event. A webhook source works differently: its events go through a queue, and a failing trigger is retried there.', snippet: 'lowStockTrigger' },
  { name: 'Stop', gist: 'Each teardown runs', title: 'On shutdown, every source lets go', text: 'Stopping the service runs each source’s teardown, so connections close and timers clear. A teardown that throws is logged and the rest still run.', snippet: 'api-trigger-service', focus: ['stop()'] },
]

const TRIGGER = 'the trigger'
const SOURCE = 'a listening source'
const WEBHOOK = 'a webhook source'
const RUN = 'running it'

/** wireTrigger, wireTriggerSource, wireTriggerWebhookSource and the services (trigger.types.ts, webhook-source.types.ts). */
export const PROPERTIES: DeckItem[] = [
  { group: TRIGGER, name: 'name', title: 'The name a source fires', text: 'The contract between the two halves. A source fires the trigger with the same name. For a webhook source, the name is the source and the event joined by a colon, such as warehouse:stock.low.', snippet: 'wireTrigger' },
  { group: TRIGGER, name: 'func', title: 'The function to run', text: 'Runs once per event, with the event data as its input.', snippet: 'lowStockTrigger' },
  { group: TRIGGER, name: 'description', title: 'Say what firing means', text: 'For whoever reads the wiring later. It has no effect at runtime.', snippet: 'ft-trigger-described', focus: ['description:'] },
  { group: TRIGGER, name: 'tags', title: 'Choose what goes in a build', text: 'Filters the trigger in or out of a build. It has no effect at runtime.', snippet: 'ft-trigger-described', focus: ['tags:'] },
  { group: SOURCE, name: 'name', title: 'Which trigger it fires', text: 'Must match a wireTrigger. Two sources with the same name throw at startup.', snippet: 'ft-trigger-source', focus: ['name: \'low-stock'] },
  { group: SOURCE, name: 'func', title: 'The code that listens', text: 'A trigger function: it subscribes, calls invoke for each event, and returns a teardown. Its type parameters type the config it takes and the events it fires.', snippet: 'ft-trigger-source', focus: ['func: warehouseStockFeed'] },
  { group: SOURCE, name: 'input', title: 'Its config', text: 'Handed to the source when it starts. Required when the source declares an input type.', snippet: 'ft-trigger-source', focus: ['input: {'] },
  { group: SOURCE, name: 'pikkuUserId', title: 'Run the target as a user', text: 'A second argument to invoke. The target then runs as that user, with their stored session and credentials. Pass only a user the source established itself, never one read out of the event.', more: SESSIONS, snippet: 'ft-trigger-user', focus: ['pikkuUserId'] },
  { group: WEBHOOK, name: 'route', title: 'Where it is posted to', text: 'Defaults to /webhooks/ and the source name. A method list covers providers that check the URL with a GET and deliver with a POST. A HEAD request is answered with a 200.', snippet: 'ft-trigger-webhook', focus: ['route:', 'method:'] },
  { group: WEBHOOK, name: 'verify', title: 'Refuse unsigned requests', text: 'An HMAC over the raw body, a shared token in a header, a public-key signature, or your own check. A request with a body that fails is a 401, and so is one when no secret is set. Declaring it declares the credential that holds the secret.', snippet: 'ft-trigger-webhook', focus: ['verify:', 'hmac'] },
  { group: WEBHOOK, name: 'events', title: 'What it can produce', text: 'A schema per event. An event that fails its schema is logged and dropped. Events no trigger listens for are answered and dropped, so the provider does not retry them.', snippet: 'ft-trigger-webhook', focus: ['events:', '\'stock.low\''] },
  { group: WEBHOOK, name: 'receive', title: 'Turn a request into events', text: 'Gets the request exactly as it arrived and returns its events. Leave it out and the JSON body is one event for the trigger named after the source.', snippet: 'ft-trigger-webhook', focus: ['receive:'] },
  { group: WEBHOOK, name: 'check, setup, teardown', title: 'Register with the provider', text: 'Optional steps on the source that check, create and remove the provider’s registration for this deployment’s URL. These commands run them. With no setup, you get instructions to register the URL by hand.', snippet: 'cmd-webhooks' },
  { group: RUN, name: 'triggerService', title: 'Start the listening sources', text: 'Starts every source that has a trigger, in this process, and tears them down on stop. A standalone build starts it when it boots.', snippet: 'api-trigger-service' },
  { group: RUN, name: 'incomingWebhookService', title: 'Queue what webhooks deliver', text: 'Puts each verified event on the pikku-incoming-webhooks queue. When an event carries an id, the job id is built from it, so queues that honour job ids drop a redelivery.', snippet: 'api-incoming-webhooks', focus: ['accept'] },
  { group: RUN, name: 'triggerSourceStore', title: 'Turn webhook sources on and off', text: 'Optional. With a store, a webhook source answers 404 until it is enabled, and enabling it registers it with the provider.', snippet: 'api-trigger-sources', focus: ['setTriggerSourceEnabled'] },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(PROPERTIES, [
  [TRIGGER, 'The trigger'],
  [SOURCE, 'A listening source'],
  [WEBHOOK, 'A webhook source'],
  [RUN, 'Running it'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'The built-in trigger service runs in one process. Start it on a second instance and every source subscribes twice.' },
  { text: 'A source with no trigger of the same name is skipped, and a trigger with no source never fires. Both are logged, not errors.' },
  { text: 'A listened event that fails is logged, not retried. Use a webhook source, or put the work on a queue, when it has to happen.' },
  { text: 'The built-in service calls functions. To start a workflow from an event, have the trigger’s function start it.' },
  { text: 'A webhook source with events to deliver needs an incomingWebhookService to queue them. Without one the request fails.' },
]

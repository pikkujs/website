import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against @pikku/core 0.12.166 (analytics/*, function/function-runner, otlp/runtime-telemetry, otlp/loopback),
   @pikku/react 0.12.23 (analytics, pikku-provider) and @pikku/cli 0.12.221 (wirings/analytics, resolve-scaffold-feature,
   commands/dev and serve, the generated local services), and by running pikku db generate on a copy of the shop
   with one event declared. */

const DOCS = { to: '/docs/core-features/analytics', label: 'Read more about analytics' }
const TELEMETRY = { to: '/docs/middleware/built-in', label: 'Read more about telemetry' }

/** One finished checkout, from the declaration to a record a sink receives, and the trace beside it. */
export const STORY: DeckItem[] = [
  { name: 'Declare', title: 'Name each event, with its fields', text: 'defineAnalyticsEvents takes a Zod schema per event. pikku all reads the declaration and types every recorder from it.', snippet: 'analyticsEvents', focus: ['checkout_completed', 'amount:'], more: DOCS },
  { name: 'Record', title: 'A function records it', text: 'analytics is on the services of every function; you do not create it. The record is stamped with who called, which function ran and the trace id, and written when the call finishes, even if it threw.', snippet: 'an-record', focus: ['analytics!.record', "name: 'checkout_completed'"], main: true },
  { name: 'See it', title: 'With nowhere to send it, it is logged', text: 'Until a sink is registered, each record goes to the logger at debug level, so turn the level down to see it.', snippet: 'an-debug' },
  { name: 'Keep it', title: 'A table for the events, when you want one', text: 'With events declared, pikku db generate adds a pikku_analytics_events table to the migration. Once it exists, pikku dev keeps every declared event in it.', snippet: 'cmd-an-tables' },
  { name: 'Open a route', title: 'Let the browser send events', text: 'scaffold.analytics generates POST /analytics. Each batch is checked against your declarations, and only pages on your own origin may send one unless you turn the origin lock off.', snippet: 'cfg-an-scaffold' },
  { name: 'In the browser', title: 'A client typed with the same events', text: 'createAnalytics buffers events and sends them in batches, and on the way out of the page. enabled is asked before each event and each send, so nothing leaves without consent.', snippet: 'createAnalyticsClient', focus: ['createAnalytics<AnalyticsEvent>', 'enabled:'] },
  { name: 'Who it was', title: 'Identity and consent from cookies', text: 'An identity resolver runs for each record: here it reads a consent cookie and a vendor id, and mints an anonymous id once consent is given.', snippet: 'analyticsIdentity' },
  { name: 'Send it on', title: 'A sink receives the events it names', text: 'A sink is a class with one write method that takes a batch. Register it on the analyticsSinks the runtime hands you, with the events it should get.', snippet: 'analyticsServices', focus: ['analyticsSinks.add', 'checkout_completed: true'] },
  { name: 'Trace it', title: 'Every call is a span', text: 'pikku dev and pikku serve trace each function call. Point PIKKU_OTLP_ENDPOINT at a collector and traces, logs and metrics are sent there over OTLP/HTTP; the span has the same trace id as the record.', snippet: 'cmd-tel-dev', more: TELEMETRY },
]

const CLIENT = 'client'
const IDENTITY = 'identity'
const SINKS = 'sinks'
const TRACES = 'traces'

const SET: DeckItem[] = [
  { group: CLIENT, name: 'endpoint', title: 'Where batches go', text: 'The generated route, or a function that returns a URL.', snippet: 'createAnalyticsClient', focus: ['endpoint:'] },
  { group: CLIENT, name: 'enabled', title: 'Only with consent', text: 'Checked when an event is added and again before a send. If it is false at send time the buffer is dropped.', snippet: 'createAnalyticsClient', focus: ['enabled:'] },
  { group: CLIENT, name: 'usePikkuAnalytics', title: 'From a component', text: 'Reads the client from PikkuProvider. createPikku does not add one, so put it on the object yourself.', snippet: 'an-provider', focus: ['analytics: createAnalytics', 'usePikkuAnalytics'] },
  { group: IDENTITY, name: 'cookieAnalyticsIdentity', title: 'Read consent and ids from cookies', text: 'Each consent purpose and vendor id names a cookie. A cookie set to 0, false, denied, deny or no means no.', snippet: 'cookieAnalyticsIdentity' },
  { group: IDENTITY, name: 'anonymousAnalyticsIdentity', title: 'A random id per visitor', text: 'Kept in a cookie, pikku_aid unless you name one. requires holds it back until those purposes are consented to.', snippet: 'anonymousAnalyticsIdentity' },
  { group: IDENTITY, name: 'mintCookie', title: 'Set a vendor’s cookie yourself', text: 'Writes a first-party cookie once per request, only on HTTP, and only with the consent it requires.', snippet: 'mintVendorCookie', focus: ['mintCookie('] },
  { group: IDENTITY, name: 'composeAnalyticsIdentity', title: 'Several resolvers, in order', text: 'Later ones see what earlier ones found, so the consent reader goes first.', snippet: 'analyticsIdentity', focus: ['composeAnalyticsIdentity'] },
  { group: SINKS, name: 'AnalyticsService', title: 'Write your own sink', text: 'One method, always a batch.', snippet: 'analyticsService' },
  { group: SINKS, name: 'analyticsSinks.add', title: 'Name the events it gets', text: 'The map is required. A sink receives only the events it names.', snippet: 'analyticsServices', focus: ['analyticsSinks.add', 'checkout_completed: true'] },
  { group: TRACES, name: 'PIKKU_OTLP_ENDPOINT', title: 'Where telemetry goes', text: 'Sent to /v1/traces, /v1/logs and /v1/metrics under it. Nothing is sent while it is unset.', snippet: 'cmd-tel-dev' },
  { group: TRACES, name: 'PIKKU_OTLP_ALLOW_REMOTE', title: 'A collector on another machine', text: 'Without it only a loopback address is accepted. A remote one must use https.', snippet: 'cmd-sa-otlp', more: { to: '/deploy/standalone', label: 'See standalone' } },
  { group: TRACES, name: 'PIKKU_OTLP_HEADERS', title: 'Credentials for the collector', text: 'Comma-separated name=value pairs, percent-encoded. There is a variable per signal as well, such as PIKKU_OTLP_TRACES_HEADERS.', snippet: 'cmd-tel-headers' },
  { group: TRACES, name: 'PIKKU_OTLP_LOG_FIELDS · LOG_LEVEL', title: 'What logs carry', text: 'Logs from info up are exported with the message only. LOG_FIELDS=1 adds their fields; LOG_LEVEL raises the floor.', snippet: 'cmd-tel-fields' },
  { group: TRACES, name: 'PIKKU_OTLP_SERVICE_NAME', title: 'The name on every span', text: 'Without it, PIKKU_PROJECT, or the name of the project’s folder.', snippet: 'cmd-tel-name' },
  { group: TRACES, name: 'PIKKU_TELEMETRY=0', title: 'Turn it all off', text: 'No tracer and a plain logger.', snippet: 'cmd-tel-off' },
  { group: TRACES, name: 'scaffold.otlpRuns', title: 'Watch runs as they happen', text: 'Generates routes that list recent runs and stream new ones, for callers with the pikku:otlp:runs scope, fed by pikku dev and pikku serve.', snippet: 'cfg-an-otlp-runs' },
]

export const SETTING_GROUPS = inGroups(SET, [
  [CLIENT, 'The browser client'],
  [IDENTITY, 'Identity and consent'],
  [SINKS, 'Sinks'],
  [TRACES, 'Telemetry'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'Pikku records consent but does not enforce it on delivery. A sink reads record.userIdentity.consent and decides for itself.' },
  { text: 'Once any sink is registered, an event that no sink names goes nowhere. Nothing falls back to the logger.' },
  { text: 'The call waits for the sinks when it finishes, so a slow sink makes the response slower.' },
  { text: 'record() on the server is not checked against the declarations. POST /analytics is, and one bad event rejects the whole batch.' },
  { text: 'The run routes from scaffold.otlpRuns answer 404 unless pikku dev or pikku serve is feeding them, so not in a standalone build.' },
]

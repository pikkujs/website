import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against the published @pikku/core 0.12.166 (dist/services/audit-service; dist/function/function-runner,
   which installs auditLog for an audited function), @pikku/kysely 0.13.48 (KyselyAuditService, createAuditedKysely)
   and the metadata @pikku/cli 0.12.221 generates. The shop's code is lib/examples/platform.example.ts and services.ts
   (shopWireServices).

   Known issue DEV-145, still true in these packages: the inspector marks a function singletonServicesOnly when every
   service it reads is a singleton, and the runner then skips createWireServices, so the audited kysely that
   shopWireServices builds never reaches it (requestRestockAlert has audit: true and singletonServicesOnly: true).
   The page promises only what the runner enforces: the events a function writes. Query capture is described with
   that limit, and nothing here says every database write is recorded. */


/** One cancelled order, from the switch on the function to reading the trail back. */
export const STORY: DeckItem[] = [
  { name: 'Opt in', title: 'audit: true is the switch', text: 'cancelOrderOnRecord is marked audit: true. A function without it can still call auditLog.write, but nothing is kept, and Pikku logs a warning once naming the function, so a forgotten switch shows up.', snippet: 'au-cancel', focus: ['audit: true'] },
  { name: 'Write it', title: 'Say what happened', text: 'After the order is cancelled, the function writes order.cancelled, with the order and the reason in metadata. Pikku hands an audited function its auditLog whenever the app has an audit service, whatever else the function uses.', snippet: 'au-cancel', focus: ['auditLog.write({', "type: 'order.cancelled'", 'metadata:'], main: true },
  { name: 'Filled in', title: 'Who, where and when are added for you', text: 'Each event gets the function’s name, how it was called, its trace and the time, and the caller: the user and organisation from the session, and the Pikku user id, which even a signed-out caller has. Leave the user out of metadata.', snippet: 'api-audit-event', focus: ['functionId?:', 'wireType?:', 'traceId?:', 'userIdentity?:'] },
  { name: 'No secrets', title: 'A secret does not compile', text: 'write is guarded like the logger. A secret value anywhere in the event, however deep, makes the call a type error rather than a row in the trail.', snippet: 'api-audit-log', focus: ['write<E'] },
  { name: 'Best effort', title: 'Kept when the call ends', text: 'By default the events are held and written together once the function returns. If writing them fails, a warning is logged and the cancellation still stands.', snippet: 'api-audit-log', focus: ['flush()', 'close()'] },
  { name: 'Or strict', title: 'For when a missing record is worse', text: 'With durability set to transactional, each write waits for the audit service, and a failed write fails the function. The audit service is not part of your database transaction, so write once the change has committed.', snippet: 'au-transactional', focus: ["durability: 'transactional'"] },
  { name: 'Where it goes', title: 'The audit service keeps it', text: 'Events go to the audit service the app was given. The one in @pikku/kysely writes them to an audit table, every column text on every engine, so a local run and a deployed one write the same rows. The shop’s migrations already create that table.', snippet: 'api-kysely-audit', focus: ['audit(event', 'write(batch'] },
  { name: 'Read it back', title: 'Ask the trail', text: 'query filters by type, user, organisation and time, newest first, a page at a time. An audit service that cannot be read leaves query out, so check for it rather than reading an empty trail as a quiet week.', snippet: 'au-read', focus: ['audit.query({', "types: ['order.cancelled']"] },
]

const FN = 'fn'
const EVENT = 'event'
const SERVICE = 'service'
const AUTO = 'auto'

/** The function setting, the event, the audit service and the optional query capture. */
const SETTINGS: DeckItem[] = [
  { group: FN, name: 'audit: true', title: 'Keep what it writes', text: 'Best effort: written when the function returns.', snippet: 'au-cancel', focus: ['audit: true'] },
  { group: FN, name: 'durability', title: 'best-effort or transactional', text: 'Transactional waits on every write and fails the function if one fails.', snippet: 'au-transactional', focus: ['durability:'] },
  { group: EVENT, name: 'type · source', title: 'What happened, and who said so', text: 'A name such as order.cancelled. source is explicit for an event you write, auto for one written for you.', snippet: 'api-audit-event', focus: ['type:', 'source:'] },
  { group: EVENT, name: 'outcome', title: 'How it ended', text: 'success, failed or denied.', snippet: 'au-transactional', focus: ['outcome:'] },
  { group: EVENT, name: 'metadata · input', title: 'The details', text: 'Anything you need to answer for later. Neither may hold a secret value.', snippet: 'api-audit-event', focus: ['input?:', 'metadata?:'] },
  { group: SERVICE, name: 'audit', title: 'Where the trail lives', text: 'The app’s audit service. Without one that stores, events are dropped. NoopAuditService, from @pikku/core/services and built with no arguments, is the one that keeps nothing, and what the shop falls back to.', snippet: 'api-audit', focus: ['audit(event', 'write?('] },
  { group: SERVICE, name: 'query · facets', title: 'Reading it', text: 'Optional. facets lists every user and type in the trail, for filters.', snippet: 'api-audit', focus: ['query?(', 'facets?('] },
  { group: SERVICE, name: 'verify', title: 'Tamper evidence, where a service has it', text: 'Optional, and neither the no-op nor the Kysely service has it. Treat a trail without verify as unchecked, not as intact.', snippet: 'api-audit', focus: ['verify?('] },
  { group: AUTO, name: 'createAuditedKysely', title: 'An event per query, with a limit', text: 'The shop’s createWireServices gives an audited function a database that writes an event per query, with the tables and changed columns, selects included. Pikku skips that factory for a function whose services are all singletons, as cancelOrderOnRecord’s are, so it does not see those queries. Write the events you must keep.', snippet: 'shopWireServices', focus: ['createAuditedKysely('] },
]

export const SETTING_GROUPS = inGroups(SETTINGS, [
  [FN, 'On the function'],
  [EVENT, 'In each event'],
  [SERVICE, 'The audit service'],
  [AUTO, 'Query capture'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'query and facets are optional, because a sink can be write-only, such as one that hands events to another system. A reader that finds query missing should say the trail is not readable here, not that it is empty.' },
  { text: 'When the service has a write method, a best-effort flush hands the whole call’s events over in one call. Without it they are written one at a time.' },
  { text: 'The user, organisation, function id, wire and trace id are filled in from the call. You supply only the event type and any metadata.' },
]

import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against @pikku/core 0.12.166 (wirings/flag/*, services/feature-flag-service, function/function-runner),
   @pikku/kysely 0.13.48 (kysely-feature-flag-store, schema/flag.schema), @pikku/react 0.12.23 (feature-flags,
   pikku-provider) and @pikku/cli 0.12.221 (the feature-flags scaffold and the generated local services), and by
   running the shop's feature flag examples against KyselyFeatureFlagStore on SQLite with the shop's own flag
   migration, through @pikku/core's HTTP runner, and the React client against a stubbed endpoint. */

const SCOPES = { to: '/core/scopes', label: 'Read more about scopes' }
const SDKS = { to: '/clients/sdks', label: 'Read more about the React client' }

/** The shop's calendar flag, from a declaration to everyone. */
export const STORY: DeckItem[] = [
  { name: 'Declare', gist: 'defineFeatureFlags', title: 'Name the switch', text: 'The shop declares two flags. pikku all turns the names into a FeatureFlagName type, so a misspelt flag does not compile. anyOf lists the scopes that let someone see the feature; leave it out for a plain switch.', snippet: 'ff-define', focus: ['calendar:', 'anyOf:'], more: SCOPES },
  { name: 'Gate it', gist: 'featureFlag: \'calendar\'', title: 'Put the flag on the function', text: 'While calendar is off, the call is refused with FeatureUnavailableError, a 503, from HTTP, RPC, MCP or a queue alike. The scopes are checked first: a caller without orders:read gets a 403 and never learns the feature exists.', snippet: 'ff-gate', focus: ["featureFlag: 'calendar'", "scopes: ['orders:read']"], main: true },
  { name: 'Ship it dark', gist: 'Off after the first sync', title: 'The store adds it switched off', text: 'A flag with no row in the store is on. syncFlags writes a row for each declared flag, switched off, and never touches the switch of one that is already there, so a deploy cannot undo an operator.', snippet: 'ff-operate', focus: ['flagStore(featureFlags)'] },
  { name: 'Roll it out', gist: 'enabled, percent, overrides', title: 'On for some organizations, then all', text: 'Switch it on, set a percentage and pin the accounts that must have it. Callers are bucketed by a hash of the flag and their organization, or their user id without one, so the same people stay in as the percentage grows. An override wins either way.', snippet: 'ff-operate', focus: ['setEnabled', 'setRollout', 'setOverride'] },
  { name: 'Background work', gist: 'A kill switch', title: 'It stops a cron task too', text: 'A call with no session has no one to bucket, so the percentage is skipped: the task runs whenever the flag is on, and stops when it is switched off.', snippet: 'ff-background', focus: ["featureFlag: 'calendar'"] },
  { name: 'For a given account', gist: 'assertFeatureAvailable', title: 'Check it for the organization in the input', text: 'A job knows its organization from its data, not its session. assertFeatureAvailable does the runner’s check for that subject, so the wholesale override applies.', snippet: 'ff-assert', focus: ['assertFeatureAvailable('] },
  { name: 'In the app', gist: 'useFeatureFlag', title: 'Hide the link while it is off', text: 'The app reads every flag in one request and answers from memory after that. A flag the map does not name reads false, so a misspelt name would hide the feature for good: FeatureFlagName makes it a compile error instead.', snippet: 'ff-react-hook', focus: ["useFeatureFlag<FeatureFlagName>('calendar')", '@ts-expect-error'], more: SDKS },
  { name: 'Remove it', gist: 'findStaleFlags, pruneFlags', title: 'Delete the declaration, then prune', text: 'Taking a flag out of the code marks its row undeclared; it stays switchable and keeps its overrides. pruneFlags deletes the undeclared ones when you are sure.', snippet: 'ff-prune', focus: ['findStaleFlags', 'pruneFlags'] },
]

const DECLARE = 'declare'
const SERVER = 'server'
const SOURCE = 'source'
const CLIENT = 'client'

const SET: DeckItem[] = [
  { group: DECLARE, name: 'description', title: 'What the switch does', text: 'Shown to whoever operates it. Two declarations of the same flag must agree on it.', snippet: 'ff-define', focus: ['description:'] },
  { group: DECLARE, name: 'anyOf', title: 'Who may see it', text: 'Any one of these scopes is enough. Each must be declared with defineScope, and an empty list is refused. Only the client map uses it: the runner never checks it, and scopes on the function do the refusing.', snippet: 'ff-define', focus: ['anyOf:'] },
  { group: DECLARE, name: 'the name', title: 'No colons', text: 'A colon belongs to scope ids, so pikku all refuses a flag named like one.', snippet: 'ff-define', focus: ['calendar:'] },
  { group: SERVER, name: 'featureFlag', title: 'One flag per function', text: 'Checked on every call, after the session and scopes and before the input is validated. Off is a 503 with the flag’s name in the payload.', snippet: 'ff-gate', focus: ["featureFlag: 'calendar'"] },
  { group: SERVER, name: 'resolveFlag', title: 'Both halves, for your own logic', text: 'available is the switch, rollout and overrides for this caller; capable is whether the session holds one of anyOf. The runner refuses on available alone.', snippet: 'ff-resolve', focus: ['resolveFlag('] },
  { group: SERVER, name: 'assertFeatureAvailable', title: 'The runner’s check, in your code', text: 'Throws FeatureUnavailableError when the flag is off for the subject you name. With no flag service it does nothing.', snippet: 'ff-assert', focus: ['assertFeatureAvailable('] },
  { group: SOURCE, name: 'the database store', title: 'Kept in your database', text: 'pikku dev and pikku serve create the featureFlags service on your database when its two tables exist; they come with Pikku’s migrations. It reads them at most every ten seconds.', snippet: 'ff-operate', focus: ['flagStore(featureFlags)'] },
  { group: SOURCE, name: 'CachedFlagSource', title: 'Flags from another service', text: 'Extend it and write one read. It caches for ttlMs, thirty seconds unless you say, shares one read between callers, and keeps the last good answer when a read fails.', snippet: 'ff-source', focus: ['extends CachedFlagSource', 'ttlMs', 'throw new Error'] },
  { group: SOURCE, name: 'declared', title: 'The answer before the first read', text: 'If the very first read fails, every declared flag is on. Fail open on the server is safe because scopes still decide who may call.', snippet: 'ff-source', focus: ['declared: declaredFeatureFlags'] },
  { group: SOURCE, name: 'invalidate', title: 'Do not wait for the cache', text: 'Drops the cache so the next call reads again. Call it from the provider’s webhook.', snippet: 'ff-invalidate', focus: ['invalidate()'] },
  { group: CLIENT, name: 'scaffold.featureFlags', title: 'GET /feature-flags', text: 'pikku all writes the route. It answers one true or false per declared flag for the caller, available and capable together. It needs no session: signed out, a flag with anyOf reads false.', snippet: 'cfg-ff-scaffold' },
  { group: CLIENT, name: 'createFeatureFlags', title: 'Hand the client to React', text: 'createPikku does not make one, so add it before PikkuProvider, or the flag hooks throw.', snippet: 'ff-react-provider', focus: ['createFeatureFlags<FeatureFlagName>'] },
  { group: CLIENT, name: 'useFeatureFlag', title: 'One flag', text: 'false until the map arrives and for a name it lacks. If a later request fails, the last map stays.', snippet: 'ff-react-hook', focus: ['useFeatureFlag<FeatureFlagName>'] },
  { group: CLIENT, name: 'refresh', title: 'After the session changes', text: 'The map depends on the session’s scopes, so read it again after sign-in or sign-out. bootstrap fills it before the first request.', snippet: 'ff-react-refresh', focus: ['flags.refresh()'] },
]

export const SETTING_GROUPS = inGroups(SET, [
  [DECLARE, 'The declaration'],
  [SERVER, 'On the server'],
  [SOURCE, 'Where flags are kept'],
  [CLIENT, 'In the app'],
])

export const JUMPS = [
  { id: 'how-it-works', label: 'How it works' },
  { id: 'what-it-does', label: 'The calendar' },
  { id: 'settings', label: 'Settings' },
  { id: 'good-to-know', label: 'Good to know' },
]

export const GOTCHAS: Gotcha[] = [
  { text: 'With no featureFlags service, every flag check passes. pikku dev warns and goes on without one when the flag tables are missing from the database.' },
  { text: 'A flag answers availability, not permission. Keep who-may-do-what in scopes and permissions; a client that shows the button anyway still gets the 503.' },
  { text: 'The server fails open and the app fails closed: an unread store means on, an unread map means off.' },
  { text: 'A switch takes effect when each process next reads the store, up to the cache time later.' },
  { text: 'An override is keyed on the organization id when the session has one, otherwise the user id.' },
]

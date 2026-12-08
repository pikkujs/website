import type { DeckItem } from '@/components/Story/Deck'

/* Checked against the published @pikku/cli 0.12.221 and @pikku/core 0.12.166: PKU573, PKU576, PKU562, PKU571,
   PKU574 and PKU861 by building the shop with each mistake in it, db generate and db migrate by adding, renaming,
   dropping and retyping a column on SQLite, and every command here by running it. */

const err = (code: string) => ({ to: `/docs/pikku-cli/errors/${code}`, label: `What ${code.toUpperCase()} means` })
const SCOPES = { to: '/docs/core-features/permission-guards', label: 'Read more about scopes and roles' }

const STOPS = 'stops'
const ASK = 'ask'
const TYPES = 'types'

/** The catches worth knowing, by what happens when one fires. Not a sequence. */
const CATCH: DeckItem[] = [
  { group: STOPS, name: 'PKU573', title: 'cancelOrder on an open route doesn’t build', text: 'cancelOrder is a pikkuFunc, so it always needs a signed-in user, and the shop wires it with auth: true. Turn that to false and pikku all stops. Only a pikkuSessionlessFunc can sit behind an open route, so a public endpoint is always a choice you wrote down.', snippet: 'shopCancelRoute', focus: ['auth: true'], more: err('pku573') },
  { group: STOPS, name: 'PKU571', title: 'A path parameter the function doesn’t take', text: 'Every :param in a route has to be a field of the function’s input. Here orderId is in both; rename one side only and the build stops. This works for an input written as a TypeScript type. With a Zod schema as the input, the published CLI does not check it.', snippet: 'sn-route-params', focus: ['{ orderId: string },', "route: '/orders/:orderId/status'"], more: err('pku571') },
  { group: STOPS, name: 'PKU576', title: 'A promise the build can’t check is opt-in', text: 'permissionsInBody: true claims the function checks access inside its own code. That silences the audit without gating anything, so the build refuses it unless the project allows it. Otherwise the check has to be a permissions entry the build can see.', snippet: 'sn-permissions-in-body', focus: ['permissionsInBody: true'], more: err('pku576') },
  { group: STOPS, name: 'allow.permissionsInBody', title: 'Allowing it, if you mean to', text: 'The project says yes once, in pikku.config.json, where a reviewer will see it.', snippet: 'cfg-allow-in-body' },
  { group: STOPS, name: 'PKU562', title: 'You can’t keep using a function you disabled', text: 'Mark a function disabled, with true or with the reason, and the build leaves it out. If something still calls it, inline or over RPC, that is a critical error rather than a failure someone finds later.', snippet: 'sn-disabled', focus: ['disabled:'], more: err('pku562') },
  { group: ASK, name: 'PKU574', title: 'An open function nobody meant to open', text: 'A sessionless function with expose: true, no permissions, no addon gate and no word on whether it is public can be called by anyone. Say auth: false to mark it public on purpose, or add a gate. It is a warning, and --fail-on-warn makes it fail.', snippet: 'eb-exposed-public-on-purpose', focus: ['expose: true', 'auth: false'], more: err('pku574') },
  { group: ASK, name: 'PKU861', title: 'A published contract changed under its callers', text: 'Input and output schemas are hashed into versions.pikku.json. pikku all reports a changed one and keeps building. pikku versions check fails on it, so the fix is to keep the old version and add a new one.', snippet: 'shopVersionedItem', focus: ['GetItemOutputV1 =', 'version: 1', 'version: 2'], more: err('pku861') },
  { group: ASK, name: 'PKU910', title: 'Private data in a response', text: 'With --security, the build follows each function’s return type and reports private, personal or secret fields that would be sent out. It is off by default because it is slow; --fail-on-error makes a leak fail the run.', snippet: 'cmd-security', more: err('pku910') },
  { group: TYPES, name: 'scopes', title: 'A scope nobody declared won’t type-check', text: 'defineScope turns your scope tree into a type. cancelOrder asks for orders:cancel, which the shop declares; misspell it and the type-check fails. This is TypeScript doing the work, not a Pikku error code, so it shows up wherever you type-check.', snippet: 'cancelOrder', focus: ["scopes: ['orders:cancel']"], more: SCOPES },
]

/** Declared tables, in the order a change goes from the declaration to the database. */
export const TABLES: DeckItem[] = [
  { name: 'Declare', title: 'You declare the tables', text: 'One file, db/tables.ts, exporting tables built with defineTables. Its presence is the opt-in; without it you keep writing SQL migrations by hand, as the shop template still does.', snippet: 'sn-tables', focus: ['export const tables = defineTables('] },
  { name: 'Generate', title: 'It writes SQL you can read', text: 'The command writes a migration file into db/<engine>/ for you to read, review and commit. Nothing is hidden in a runtime: the SQL file is the migration.', snippet: 'cmd-db-generate' },
  { name: 'Rename', title: 'Additions and renames just happen', text: 'New tables and columns are added. A column declared with renamedFrom is renamed and keeps its rows, instead of being dropped and re-created.', snippet: 'sn-tables', focus: ['renamedFrom'] },
  { name: 'Change a type', title: 'It won’t guess how to change a type', text: 'Turn userId from text into integer and the command refuses, naming the column. A changed constraint is refused the same way. You write that migration yourself, because only you know what the data should become.', snippet: 'sn-tables', focus: ['userId:'] },
  { name: 'Drop', title: 'A drop needs a yes', text: 'Remove a column from the declaration and nothing is written for it until you approve. On a terminal you are asked. With no terminal, as in CI, a script or an agent working in a shell, it refuses unless you pass --allow-destructive. An approved drop is labelled with a -- pikku:destructive comment in the SQL.', snippet: 'cmd-db-generate-drops', main: true },
  { name: 'Apply', title: 'Applying it asks a second time', text: 'pikku db migrate refuses any pending migration carrying that marker, and applies nothing, unless it too is given --allow-destructive. It also reports when db/tables.ts is ahead of the migrations.', snippet: 'cmd-db-migrate-drops' },
  { name: 'Freeze', title: 'Shipped migrations stay shipped', text: 'pikku validate treats the migration files on a base branch (origin/main unless you name another) as frozen: they may not be edited, deleted or renamed.', snippet: 'cmd-validate-migrations' },
]

const BUILD = 'build'
const CI = 'ci'
const DB = 'db'

/** The commands and flags behind all of this. */
const COMMANDS: DeckItem[] = [
  { group: BUILD, name: 'pikku all', title: 'Inspect, generate and check', text: 'Reads every function and wiring, writes the generated code and reports what it finds. Critical findings always fail it.', snippet: 'cmd-sdk' },
  { group: BUILD, name: '--fail-on-error', title: 'Fail on errors too', text: 'By default only critical findings fail the build. This makes error-level findings, such as a leak found by --security, fail it as well.', snippet: 'cmd-fail-on-error' },
  { group: BUILD, name: '--fail-on-warn', title: 'Fail on warnings too', text: 'Turns warnings, such as an exposed function with no gate, into failures. It implies --fail-on-error.', snippet: 'cmd-fail-on-warn' },
  { group: BUILD, name: '--security', title: 'Look for leaks', text: 'Runs the data-classification scan over return types. Off by default because it is slow.', snippet: 'cmd-security', more: err('pku910') },
  { group: BUILD, name: '--strict-meta', title: 'Insist on descriptions', text: 'Fails when an agent’s tool has no description, or a permission never looks at its data. Quality gates, so off by default.', snippet: 'cmd-strict-meta' },
  { group: CI, name: 'pikku validate', title: 'Run every check', text: 'Runs the whole set, type-checks included, and exits non-zero on any error.', snippet: 'cmd-validate' },
  { group: CI, name: 'pikku versions check', title: 'Compare contracts', text: 'Compares the code with the committed versions.pikku.json and fails on a changed contract. Run it before pikku all, which can add to that file.', snippet: 'cmd-versions-check', more: { to: '/core/versioning', label: 'Read more about versioning' } },
  { group: CI, name: '--migrations-base', title: 'Which migrations are frozen', text: 'The git ref whose migration files may not change.', snippet: 'cmd-validate-migrations' },
  { group: DB, name: 'pikku db generate', title: 'Write migrations from db/tables.ts', text: 'Adds and renames freely, refuses type changes, and asks before any drop.', snippet: 'cmd-db-generate' },
  { group: DB, name: 'pikku db migrate', title: 'Apply them', text: 'Applies pending migrations and regenerates the database types.', snippet: 'cmd-db-migrate' },
  { group: DB, name: '--local-only', title: 'Only this machine', text: 'Refuses any database that is not on the machine you run it on.', snippet: 'cmd-db-migrate-local' },
  { group: DB, name: '--allow-destructive', title: 'Say yes to a drop', text: 'On db generate, writes the drops without asking, still marked. On db migrate, applies marked migrations.', snippet: 'cmd-db-generate-drops' },
  { group: DB, name: 'pikku db check', title: 'Spot drift', text: 'Reports how the configured database differs from the schema its migrations describe.', snippet: 'cmd-db-check' },
  { group: DB, name: 'pikku db baseline', title: 'Adopt an existing database', text: 'Records pending migrations as applied, for a database that already has what they describe.', snippet: 'cmd-db-baseline' },
]

const grouped = (list: DeckItem[], groups: [string, string][]): DeckItem[] =>
  groups.map(([title, group]) => ({ name: title, title, text: '', parts: list.filter((p) => p.group === group) }))

export const CATCH_GROUPS = grouped(CATCH, [
  ['Stops the build', STOPS],
  ['Reported, and fails when you ask', ASK],
  ['Caught by the type-check', TYPES],
])

export const COMMAND_GROUPS = grouped(COMMANDS, [
  ['The build', BUILD],
  ['In CI', CI],
  ['The database', DB],
])

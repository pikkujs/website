import type { DeckItem } from '@/components/Story/Deck'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against @pikku/cli 0.12.221 (cli.wiring.js for the command list, functions/commands/db-*.js,
   functions/db/{table-declaration,local-db,sensitive-names,annotation-parser}.js), @pikku/core 0.12.166 (db, classification),
   @pikku/kysely 0.13.48 (classification-plugin, classification-crypto, create-audited-kysely), and by running db generate,
   migrate, reset, check, codegen, baseline and audit, and `pikku all --security`, on a copy of the shop template. */

const SINKS = { to: '/core/safety-net', label: 'See what else the build catches' }

/** The shop's restock list, from its declaration to the rows in it. */
export const STORY: DeckItem[] = [
  { name: 'Declare it', title: 'The shop wants to remember who is waiting', text: 'db/tables.ts exports tables built with defineTables. restockAlert says which item, whose email and whether it has been sent. Names are written the way queries write them, in camelCase; the SQL gets snake_case.', snippet: 'db-tables', focus: ['restockAlert: {', 'itemId:', "security: 'pii'"] },
  { name: 'Generate', title: 'One command writes the SQL', text: 'pikku db generate builds your declaration in a throwaway database, compares it with what your migrations already build, and writes only what is missing.', snippet: 'cmd-db-generate' },
  { name: 'Review it', title: 'The migration is a file you read', text: 'It lands in db/sqlite/ as 0009-app-tables.sql: the table, its index, and the trigger that moves updatedAt. Commit it with the code.', snippet: 'db-migration' },
  { name: 'Apply it', title: 'Applying it writes the types', text: 'pikku db migrate runs what is pending, then reads the database back and regenerates the Kysely types, Zod schemas, enum unions and the classification of every column.', snippet: 'cmd-db-migrate' },
  { name: 'Typed', title: 'The table is now a TypeScript type', text: 'email is personal data, status is waiting or sent, phone only takes ciphertext, and updatedAt takes neither an insert nor an update.', snippet: 'db-schema-type', focus: ['email:', "Private<'waiting' | 'sent'>", 'updatedAt:'] },
  { name: 'Validated', title: 'The input comes from the table', text: 'Each table also gets Zod schemas for a row, an insert and a patch. Pick the fields a caller may send, and the email is checked as an email because the column said it was one.', snippet: 'db-zod-import', focus: ['RestockAlertInsertZ.pick'] },
  { name: 'Write', title: 'A function saves the request', text: 'kysely arrives on the services, already typed with your tables. Misspell a column, or leave out a required one, and it does not compile.', snippet: 'requestRestockAlert', focus: ['{ kysely }', "insertInto('restockAlert')", '.values('], main: true },
  { name: 'Read', title: 'Reading it back is typed too', text: 'The list of alerts that can be sent joins the item and selects only an id and a name. The value waiting is checked against the values the column allows.', snippet: 'listDueRestockAlerts', focus: ["selectFrom('restockAlert')", ".select(['restockAlert", ".where('restockAlert.status'"] },
  { name: 'Guard', title: 'The email can’t slip into a log unnoticed', text: 'Because the column is pii, pikku all --security reports PKU954 when a value read from it is handed to the logger. It is a check on your code at build time; nothing is redacted while the app runs.', snippet: 'db-log-refused', focus: ["select(['restockAlertId', 'email'])", 'logger.info'], more: SINKS },
  { name: 'Record', title: 'Who changed it is written down', text: 'requestRestockAlert sets audit: true, so the shop hands it a kysely that turns each query into an audit event: the tables, the columns and the values written. The template keeps none of them until it is given an audit service.', snippet: 'shopWireServices', focus: ['createAuditedKysely'], more: { to: '/docs/api/audit-service', label: 'Read about the audit service' } },
  { name: 'Seed', title: 'A fresh database already has someone waiting', text: 'db/sqlite-dev-seed.sql runs after the migrations when you reset the database, so the sold-out decaf has an alert to work with.', snippet: 'db-seed', focus: ['INSERT INTO restock_alert', "'rst_decaf'"] },
]

const SCHEMA = 'schema'
const CARE = 'care'
const TOOLS = 'tools'

const CMD: DeckItem[] = [
  { group: SCHEMA, name: 'db generate', title: 'Write the migrations', text: 'For db/tables.ts, Better Auth, Pikku’s own tables and wired addons. It adds tables, columns and indexes and renames what says renamedFrom. A changed type or default, or a new required column with no default, is refused: you write that migration.', snippet: 'cmd-db-generate' },
  { group: SCHEMA, name: 'db generate --allow-destructive', title: 'Say yes to a drop', text: 'Removing a column or a declared table loses data. On a terminal you are asked; with no terminal it is refused unless you pass this. Each drop gets its own file, marked -- pikku:destructive.', snippet: 'cmd-db-generate-drops' },
  { group: SCHEMA, name: 'db migrate', title: 'Apply them', text: 'Runs pending migrations and regenerates the types. It fails if db/tables.ts is ahead of the migrations, or Better Auth’s tables are not all there.', snippet: 'cmd-db-migrate' },
  { group: SCHEMA, name: 'db migrate --local-only', title: 'Only this machine', text: 'Refuses a database whose host is anywhere else.', snippet: 'cmd-db-migrate-local' },
  { group: SCHEMA, name: 'db migrate --allow-destructive', title: 'Say yes a second time', text: 'A migration marked destructive stops db migrate before anything is applied, until you pass this.', snippet: 'cmd-db-migrate-drops' },
  { group: SCHEMA, name: 'validate --migrations-base', title: 'Shipped migrations stay shipped', text: 'Not a db command, but the other half of the safety: pikku validate refuses an edit, delete or rename of a migration already on the base branch.', snippet: 'cmd-validate-migrations' },
  { group: CARE, name: 'db check', title: 'Does the database still match?', text: 'Compares the configured database with what the migrations build. A missing table or column fails it, as does a declaration ahead of the migrations. Extra tables are only listed.', snippet: 'cmd-db-check' },
  { group: CARE, name: 'db baseline', title: 'Adopt a database that already has it', text: 'Records pending migrations as applied without running them, and refuses if anything they describe is missing.', snippet: 'cmd-db-baseline' },
  { group: CARE, name: 'db reset', title: 'Start over, with the seed', text: 'Wipes the database, replays every migration, then runs db/<engine>-dev-seed.sql. It refuses when NODE_ENV is production, but it does delete data: point it at a database you can lose.', snippet: 'cmd-test-db-reset' },
  { group: CARE, name: 'db reset --no-seed', title: 'Start empty', text: 'Stops after the migrations, for working on a shop with nothing in it yet.', snippet: 'cmd-db-reset-empty' },
  { group: TOOLS, name: 'db codegen', title: 'Types without a database', text: 'Applies the migration files to a throwaway database and regenerates the types from that, without connecting to yours.', snippet: 'cmd-db-codegen' },
  { group: TOOLS, name: 'db audit', title: 'What is in there, and how private', text: 'Prints every column as public, private or secret (personal columns are listed with the private ones), then those with no anonymize strategy.', snippet: 'cmd-db-audit' },
  { group: TOOLS, name: 'db export', title: 'Tables shipped by an addon', text: 'Run inside an addon that has its own db/tables.ts: it publishes the declaration as plain data, and the app that wires the addon creates the tables with its own db generate.', snippet: 'cmd-db-export' },
]

export const COMMAND_GROUPS = inGroups(CMD, [
  [SCHEMA, 'Change the schema'],
  [CARE, 'Look after a database'],
  [TOOLS, 'Types, privacy and addons'],
])

const COLUMNS = 'columns'
const PRIVACY = 'privacy'
const RUNS = 'runs'

const SET: DeckItem[] = [
  { group: COLUMNS, name: 'type', title: 'What a column holds', text: 'id, key, text, string(n), integer, bigint, real, boolean, timestamp, timestamptz, uuid or json, turned into SQL for the engine you run.', snippet: 'db-col-values', focus: ["type: 'integer'", "type: 'text'"] },
  { group: COLUMNS, name: 'primaryKey · required', title: 'The key, and what can’t be empty', text: 'required is NOT NULL. A key over several columns goes on the table as primaryKey.', snippet: 'db-col-keys', focus: ['primaryKey: true', 'required: true'] },
  { group: COLUMNS, name: 'references · onDelete', title: 'Point at another table', text: 'Written as table.column, and the type is taken from the target. onDelete is cascade, setNull, restrict (the default) or noAction.', snippet: 'db-col-keys', focus: ['references:'] },
  { group: COLUMNS, name: 'default · onUpdate', title: 'Values the database fills in', text: 'A literal, { now: true } or { uuid: true }. onUpdate sets a column when an update leaves it alone; on SQLite and Postgres that is a trigger.', snippet: 'db-col-times', focus: ['default:', 'onUpdate:'] },
  { group: COLUMNS, name: 'input: false', title: 'Only the server sets it', text: 'Left out of the insert and patch schemas, and writing it from your code does not compile.', snippet: 'db-col-times', focus: ['input: false'] },
  { group: COLUMNS, name: 'unique · indexes', title: 'Across several columns', text: 'One alert per item and email, and an index on the column the shop filters by. A column can also say unique or index on its own.', snippet: 'db-col-table' },
  { group: COLUMNS, name: 'enum · min · max', title: 'Which values are allowed', text: 'Also minLength, maxLength and pattern. They shape the types and Zod schemas. Postgres and MySQL get CHECK constraints too; SQLite does not, and db generate says so.', snippet: 'db-col-values', focus: ['enum:', 'min: 1'] },
  { group: COLUMNS, name: 'renamedFrom', title: 'Rename and keep the rows', text: 'Give the old name and generate writes a rename instead of a drop and an add. It works for a table too. Delete it once the migration is applied.', snippet: 'sn-tables', focus: ['renamedFrom'] },
  { group: COLUMNS, name: 'declareOnly', title: 'A table something else made', text: 'The shop’s order table was written by hand, so no SQL is generated for it. Declaring it adds what its columns mean, and checks them against the real table.', snippet: 'db-declare-only', focus: ['declareOnly: true'] },
  { group: PRIVACY, name: 'security', title: 'How private a column is', text: 'public, private, pii or secret. A column that says nothing is private. The level travels with the generated type, so a value read from the column carries it.', snippet: 'db-col-email', focus: ["security: 'pii'"] },
  { group: PRIVACY, name: 'all --security', title: 'Make the build check it', text: 'Personal data in a log or webhook is PKU954, a secret there is PKU953, and classified fields a function returns are PKU910. The scan is a net, not a proof, and only runs when asked.', snippet: 'cmd-security', more: SINKS },
  { group: PRIVACY, name: 'unmarked names', title: 'It notices what looks personal', text: 'A column named like an email, address or token with no security level makes db migrate warn (PKU486, PKU487) until you say what it is.', snippet: 'db-declare-only', focus: ['shippingAddress:'] },
  { group: PRIVACY, name: "form: 'hashed'", title: 'A value you only compare', text: 'The type accepts only a value marked as hashed, so a raw token does not compile.', snippet: 'db-col-secrets', focus: ['unsubscribeToken:'] },
  { group: PRIVACY, name: "form: 'wrapped' · keyId", title: 'A value you encrypt and read back', text: 'Stored as ciphertext under a key you hold, named by keyId. sealed is for ciphertext this app can write but not open.', snippet: 'db-col-secrets', focus: ["form: 'wrapped'", 'keyId:'] },
  { group: PRIVACY, name: 'createClassificationPlugin', title: 'Turn the encryption on', text: 'Pikku does not attach this for you. Add the plugin to your kysely with a way to find the key: wrapped columns come back decrypted, and a plain write is refused.', snippet: 'db-encrypt-plugin', focus: ['resolveKEK:', 'createClassificationPlugin('] },
  { group: PRIVACY, name: 'encryptColumn', title: 'Write an encrypted value', text: 'Encrypt where you write, naming the column’s keyId.', snippet: 'db-encrypt-write', focus: ['encryptColumn('] },
  { group: PRIVACY, name: 'classification', title: 'How a copy should disguise it', text: 'fake:email, fake:name, hash or keep. It is recorded with the column and listed by db audit; none of these commands rewrites any data.', snippet: 'db-col-email', focus: ["classification: 'fake:email'"] },
  { group: PRIVACY, name: 'format', title: 'Check the shape of a string', text: 'format: email keeps the type a string and tightens the Zod schema to match.', snippet: 'db-col-email', focus: ["format: 'email'"] },
  { group: PRIVACY, name: 'kind · tsType', title: 'Say what the value really is', text: 'kind: date gives you a Date, and tsType names your own type for a JSON column. pikku dev converts the stored values for you.', snippet: 'db-col-times', focus: ["kind: 'date'"] },
  { group: PRIVACY, name: 'description', title: 'A note on the column', text: 'Kept with the schema for whoever, or whatever, reads it next.', snippet: 'db-declare-only', focus: ['description:'] },
  { group: RUNS, name: 'SQLite', title: 'A file, with nothing to set up', text: 'The shop has a db/sqlite folder, so its database is a file in .pikku-runtime. Your services receive kysely typed with the generated tables.', snippet: 'shopSingletonServicesType', focus: ['kysely: Kysely<DB>'] },
  { group: RUNS, name: 'Postgres · MySQL', title: 'Name a server in your config', text: 'Set exactly one of postgresUrl, mysqlUrl or sqliteDb. Migrations then live in db/postgres or db/mysql. A db/postgres folder with no URL runs an embedded Postgres on your machine.', snippet: 'db-postgres', focus: ['postgresUrl:'], more: { to: '/docs/storage/postgresql', label: 'Read about PostgreSQL' } },
  { group: RUNS, name: 'DATABASE_URL', title: 'Postgres for a built binary', text: 'A standalone build connects to the Postgres you name when it starts.', snippet: 'cmd-sa-postgres', more: { to: '/deploy/standalone', label: 'See standalone' } },
  { group: RUNS, name: 'in the binary', title: 'Migrate where it runs', text: 'The built binary migrates, reports status and backs up its own database.', snippet: 'cmd-binary-db' },
]

export const SETTING_GROUPS = inGroups(SET, [
  [COLUMNS, 'defineTables: the shape'],
  [PRIVACY, 'defineTables: personal data and secrets'],
  [RUNS, 'Where it runs'],
])

import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against pikku origin/main and the published @pikku/core 0.12.166 / @pikku/cli 0.12.221:
   packages/core/src/wirings/addon/{wire-addon,wire-remote-addon,addon-runner,addon-reach,remote-addon-auth}.ts,
   packages/core/src/services/scoped-{secret,credential,content,cache}-service.ts,
   packages/core/knowledge/decisions/security/*addon*.md, packages/cli/src/cli.wiring.ts (addons search/add, new addon),
   packages/cli/src/deploy/analyzer/analyzer.js (globalSecrets reasons in the deploy manifest).
   What an in-process addon can reach: addon-runner.ts hands it the host's singleton services, narrowing only secrets,
   credentials, content, cache and webhooks. Variables (and getAll) are not narrowed, the database and the rest are
   passed as they are, and nothing isolates its code from process.env, the filesystem, the network or
   @pikku/core/state. Do not describe it as a sandbox. The shop's own wiring is packages/functions/src/wirings/shop.payments.ts;
   the other examples are packages/functions/src/lib/examples/{addons,pages-a,runtimes,errors-a,security}.example.ts. */

const CONSUMING = { to: '/extend/connectors', label: 'Read more about using addons' }
const CREATING = { to: '/cli', label: 'Every flag of pikku new addon' }

/* ── the overview: what an addon is for ─────────────────────────────────── */

export const USES: DeckItem[] = [
  { name: 'Connect', anchor: 'connectors', title: 'Connect a service without writing its client', text: 'Stripe, SendGrid and over two hundred others are published as addons. One wiring and the shop calls stripe:paymentIntentCreate like its own function, typed, behind the scope it chose.', snippet: 'shopStripeWiring', more: { to: '/extend/connectors', label: 'Connectors' } },
  { name: 'Reuse', anchor: 'reuse', title: 'Split off part of your own app', text: 'Invoicing can live in a package of its own, with its functions, services and the secrets it needs, and be wired into this shop and the next one under whatever name each picks.', snippet: 'rt-wire-addon-local', more: { to: '/extend/reuse', label: 'Your own addons' } },
  { name: 'Limit', anchor: 'security', title: 'Decide who may call it and what it reads', text: 'The wiring sets the session and scopes every call needs, which functions your apps may reach, and which of your secrets the addon gets. It does not sandbox the addon’s code.', snippet: 'pa-addon-auth-scopes', more: { to: '/extend/security', label: 'Addon security' } },
  { name: 'Remote', anchor: 'remote', title: 'Call one that runs somewhere else', text: 'An addon can run as its own deployment. You keep a typed contract and send each call to its server with a token you name; its code never runs in your process.', snippet: 'pa-addon-remote', focus: ['wireRemoteAddon({', 'serverUrl:', 'auth:'], more: { to: '/extend/remote', label: 'Remote addons' } },
]

/* ── connectors: Stripe joining the shop ────────────────────────────────── */

export const CONNECT_STORY: DeckItem[] = [
  { name: 'Find one', title: 'Look before you write a client', text: 'pikku addons search looks through the addon registry by vendor or by what you want to do, and says whether your project already has one. With --openapi it also searches APIs that publish an OpenAPI spec.', snippet: 'cmd-addons-search', more: { to: '/addons', label: 'Search addons and connectors' } },
  { name: 'Add it', title: 'One command adds it', text: 'The shop already has Stripe, so here it adds a second one: pikku addons add sendgrid installs @pikku/addon-sendgrid, writes a wiring that needs a session and exposes nothing, and prints the secrets you have to fill in.', snippet: 'cmd-addons-add' },
  { name: 'Wire it', title: 'Its name becomes its namespace', text: 'wireAddon gives the instance a name. Every function the addon exports is then reachable as stripe:<function>.', snippet: 'ea-addon-namespace', focus: ["name: 'stripe'"] },
  { name: 'Gate it', title: 'You decide who may use it', text: 'The shop requires the payments:charge scope for anything in the Stripe addon, on top of each function’s own checks.', snippet: 'shopStripeWiring', focus: ['scopes:'], more: { to: '/extend/security', label: 'Read more about addon security' } },
  { name: 'Call it', title: 'Checkout calls Stripe like any function', text: 'chargeCard asks for stripe:paymentIntentCreate through rpc.invoke. The addon’s function types are merged into your typed client, so the input and the result are checked like your own.', snippet: 'shopSecretUsage', focus: [["rpc.invoke('stripe:paymentIntentCreate'", '});']], main: true },
  { name: 'Hear from it', title: 'Its events reach your functions', text: 'The addon checks Stripe’s webhook signature and publishes each event. The shop subscribes to stripe:payment_intent.succeeded and the rest with ordinary triggers, and maps each one to an order.', snippet: 'shopStripeTriggers', focus: ['stripe:payment_intent.succeeded'], more: { to: '/wires/trigger', label: 'Read more about triggers' } },
]

const KEYS = 'keys'
const SPEC = 'spec'
const OFFER = 'offer'
const COPY = 'copy'

export const CONNECT_SETTINGS = inGroups([
  { group: KEYS, name: 'defineSecret', title: 'It says which keys it needs', text: 'The secrets an addon declares are the ones it can read without a grant, and the ones pikku addons add tells you to fill in.', snippet: 'pa-secret-hosts', focus: ['defineSecret({', 'secretId:'], more: { to: '/core/secrets', label: 'Read more about secrets' } },
  { group: KEYS, name: 'secretOverrides', title: 'Use your names for its keys', text: 'Maps the secret the addon reads to one your app declares. credentialOverrides does the same for credentials.', snippet: 'pa-addon-overrides', focus: ['secretOverrides:'] },
  { group: KEYS, name: 'credentialOverrides', title: 'One account each, or one for everyone', text: 'The object form decides where a credential is read from: wire is each signed-in user’s own account, singleton is one for the whole deployment. The addon declares a default and the wiring decides.', snippet: 'ad-credential-mode', focus: ['credentialOverrides:'] },
  { group: KEYS, name: 'two instances', title: 'Two accounts, two names', text: 'Wire the same package twice under two names and point each at its own key. stripeUk:refundCreate and stripeUs:refundCreate are then separate.', snippet: 'ad-two-instances' },
  { group: SPEC, name: 'pikku addons add <spec>', title: 'No addon yet? Generate one', text: 'Give pikku addons add an OpenAPI spec, as a path, a URL or the name of a connector on the addons page, and it generates an addon into packages/, wires it and builds it. --auth says whether each user connects their own account (user), one key serves everyone (shared), or the API is public (none).', snippet: 'cmd-addons-openapi', more: { to: '/addons', label: 'Search addons and connectors' } },
  { group: OFFER, name: 'refHTTP · refChannel', title: 'Mount the routes it ships', text: 'An addon cannot wire its own routes, that is your decision. It can ship a contract: a named group of routes with their methods and paths worked out. wireHTTPRoutes(refHTTP("todos:todosRoutes")) mounts one, by the same namespace:name key rpc.invoke uses. Pass a basePath to mount it elsewhere, or a group config with your own middleware, tags and auth. The contract carries none of those by design, so nothing fights you for them. refChannel does the same inside wireChannel, and an unknown key is a type error.', more: { to: '/docs/pikku-cli/errors/pku921', label: 'What PKU921 means' } },
  { group: OFFER, name: 'wireTriggerSource', title: 'Listen to what it listens to', text: 'An addon can export trigger sources, such as a database change feed or a Redis channel. Declare your own trigger with wireTrigger, then point the source at it with wireTriggerSource, giving the input that says what to listen for, such as the table and the events. The handler receives the trigger’s output as typed input.', snippet: 'rt-addon-trigger-handler', focus: [['export const onChange', '});'], 'wireTrigger({', 'name:', 'func: onChange'] },
  { group: COPY, name: 'pikku cloud addon add <id>', title: 'Copy its source into your repo', text: 'Installs an addon from the Pikku Studio community registry by copying its source into addons/, or the folder --dir names, the way shadcn/ui does, so you can read, audit and fork it. It adds addons/* to the workspaces in your root package.json, so an install links it and wireAddon finds it by package name, and it records the registry id and version in pikku-addons.json. Wire it like any other addon. pikku cloud addon verify and publish are the other side.' },
  { group: OFFER, name: 'mcp · mcpEndpoint', title: 'Offer it to AI clients', text: 'true offers what the addon declared as tools; a list names the functions to offer. mcpEndpoint gives them a server of their own instead of your shared one.', snippet: 'pa-addon-mcp', focus: ['mcp:', 'mcpEndpoint:'], more: { to: '/wires/mcp', label: 'Read more about MCP' } },
  { group: OFFER, name: 'expose', title: 'Let your apps call it directly', text: 'Nothing in an addon is reachable from your apps until the wiring says so: true opens what the addon marked expose: true, a list narrows that.', snippet: 'rt-addon-expose', focus: ['expose:'] },
], [[KEYS, 'Keys and accounts'], [SPEC, 'From an OpenAPI spec'], [COPY, 'Another way in'], [OFFER, 'Where else it shows up']])

/* ── reuse: invoicing split out of the shop ─────────────────────────────── */

export const REUSE_STORY: DeckItem[] = [
  { name: 'Scaffold', title: 'Start a package', text: 'pikku new addon writes and builds a new addon package in packages/. Its services factory is handed your app’s services, with typed secrets and variables, and returns the addon’s own. --secret declares a secret for it.', snippet: 'cmd-addon-new', more: CREATING },
  { name: 'Write functions', title: 'Its functions are ordinary functions', text: 'invoiceForOrder is a pikkuFunc like any other. Its author marks what an app may do with it: expose means it may go on a route, mcp means it may be offered as a tool. Neither happens until the app’s wiring says so.', snippet: 'ad-author-function', focus: ['expose:', 'mcp:'], main: true },
  { name: 'Name its needs', title: 'Say which secrets it reads', text: 'A secret the addon declares is one it may read wherever it is wired, and one pikku addons add asks the installer to fill in. Anything else it has to be granted.', snippet: 'pa-secret-hosts', focus: ['defineSecret({', 'secretId:'], more: CREATING },
  { name: 'Wire it in', title: 'The shop wires it like any addon', text: 'From the shop’s side it is just another package. Its functions arrive as invoicing:invoiceForOrder, typed, under the scopes this wiring sets.', snippet: 'rt-wire-addon-local', more: CONSUMING },
  { name: 'Wire it twice', title: 'One package, as many instances as you need', text: 'Each wiring is its own instance, with its own name, keys and settings, and its own folder in your file store.', snippet: 'ad-two-instances' },
  { name: 'Use another', title: 'It calls other addons by the names it chose', text: 'Invoicing calls stripe:<function>, a name it chose when it was written. uses maps that name to an addon this app wired. A call to a name the app did not map is refused.', snippet: 'ad-uses', focus: ['uses:'] },
]

const NAME = 'name'
const FILES = 'files'
const TABLES = 'tables'
const WRITE = 'writing'
const SHIP = 'shipping'

export const REUSE_SETTINGS = inGroups([
  { group: NAME, name: 'name · package', title: 'Which addon, under what name', text: 'The namespace its functions are called by, and the package it ships in, spelled as published.', snippet: 'ea-addon-package-name', focus: ['wireAddon('] },
  { group: NAME, name: 'tags', title: 'Tag everything in it', text: 'Added to every function in the addon, so your tag middleware and permissions apply to them, and so a build can leave the addon out.', snippet: 'pa-addon-tags', focus: ['tags:'] },
  { group: FILES, name: 'contentBucket · contentGrants', title: 'Where its files go', text: 'Its own folder in your file store, named after the instance by default, and any other paths it may read or write.', snippet: 'pa-addon-content', focus: ['contentBucket:', 'contentGrants:'] },
  { group: TABLES, name: 'db/tables.ts', title: 'It declares tables, and does not create them', text: 'An addon runs inside the app that wires it, against that app’s database, so it declares what it needs with defineTables in its own db/tables.ts, as an app does, and the app’s migrations create them. Every table must start with the name the app wires the addon under and an underscore, or db generate refuses it, so addons cannot collide with the app or each other. declareOnly is not allowed. An addon that still has SQL under db/sqlite, db/postgres or db/mysql and no db/tables.ts is refused: that SQL is no longer published.' },
  { group: TABLES, name: 'pikku db export', title: 'Publish the declaration', text: 'pikku all already writes it on every build, as .pikku/addon/db/pikku-db-meta.gen.json, and an addon with no tables writes an empty one on purpose, so a consumer can tell a package with no tables from one that cannot say. db export writes the same file on demand.', snippet: 'cmd-db-export' },
  { group: TABLES, name: 'exports · files', title: 'Ship the file', text: 'The app finds it through the package name, so package.json must export ./.pikku/db/pikku-db-meta.gen.json, pointing at dist/.pikku/addon/db/pikku-db-meta.gen.json, and pack dist. If it cannot be found, db generate stops and names both causes, an old CLI or a missing export, instead of carrying on. A file over 1 MB or with over 1000 tables is not read.' },
  { group: TABLES, name: 'pikku db generate', title: 'The app writes the migration', text: 'Wired as usual, with no separate registration. pikku all records the declaration, db generate writes the migrations for every source not yet covered, and db migrate applies them. After an upgrade it writes only what changed, and nothing when nothing did. A remote addon contributes nothing, because its tables belong to the deployment that runs it, and an addon wired twice counts once.', snippet: 'cmd-db-generate' },
  { group: WRITE, name: 'pikku new addon', title: 'Scaffold what you need', text: 'Flags add a secret (--secret), a variable (--variable), an OAuth2 credential (--oauth) or a per-user one (--credential apikey, bearer, basic or oauth2), a screens package (--ui), and --no-test leaves out the test harness. --openapi generates the functions from a spec, with --tags, --include and --exclude to pick operations, --camelCase for the schemas, --mcp to offer them as tools and --auth for whose credential it uses. The package is built at the end unless you say --no-build, because an unbuilt addon points at a dist that does not exist yet.', snippet: 'cmd-addon-new', more: CREATING },
  { group: WRITE, name: 'addon in pikku.config.json', title: 'Say that it is an addon', text: 'addon: true makes the generated code live under .pikku/addon, so every leaf an addon authors is imported as #pikku/addon/<leaf>. An object adds the display name, description and categories the registry shows.', more: { to: '/cli', label: 'The config reference' } },
  { group: WRITE, name: 'pikkuAddonServices · pikkuAddonWireServices', title: 'Build its services from the host’s', text: 'pikkuAddonServices is handed the config and the host’s shared services, such as the logger, secrets and variables, and returns the addon’s own, such as an API client built from a secret. pikkuAddonWireServices builds them for each call and can read the signed-in user’s credential from the wire. pikkuAddonConfig, for an addon that needs a config, receives only those base services, because in an addon the host has already built its own.' },
  { group: WRITE, name: 'schemas file', title: 'Keep a function’s schemas apart', text: 'Declare an operation’s input and output schemas in a file of their own that never imports #pikku. pikku all loads that file to turn the schemas into JSON Schema, and inside an addon #pikku resolves into dist, which a first build has not written, so a schema declared beside a #pikku import fails with Cannot find module and the addon never builds from a clean checkout. The scaffold and --openapi both write them this way.' },
  { group: WRITE, name: 'defineHTTPRoutes · defineChannelRoutes', title: 'Ship routes without wiring them', text: 'An addon may declare a contract of routes but may not call wireHTTP, wireChannel or any other wire helper: that is a build error, PKU920, because installing it would mount endpoints nobody asked for. The app mounts a contract by name with refHTTP. Keep middleware and permissions out of it, because they are the app’s policy: PKU921 rejects a contract that carries them. For commands, import defineCLICommands from @pikku/core/cli and let the app mount the result with refCLI.', more: { to: '/extend/connectors', label: 'How an app mounts them' } },
  { group: WRITE, name: 'pikkuTriggerFunc', title: 'Ship a trigger source', text: 'A source is declared with pikkuTriggerFunc with an input and an output, a title and a description. Its function receives the addon’s services, the input and a trigger it calls invoke on for each event, such as a LISTEN and NOTIFY loop for table changes. The app points it at a trigger of its own.' },
  { group: WRITE, name: '--auth-config', title: 'Describe auth the spec does not', text: 'A JSON file that overrides the spec. headerName and headerFormat set a custom auth header, raw or bearer, and extraHeaders adds static headers to every request. A delegated block describes the upstream’s own login so users can sign in with the account they already have: loginPath and loginMethod, which credentials it takes (login, email, password or apiKey) and the upstream field name for each, how they travel (json, form or query), tokenPath and an optional expiresAtPath, an identity lookup for upstreams whose login returns only a token, claims saying where the user id, email, name, role and tenant live, an emailTemplate for upstreams with no email, and roles mapping the upstream’s roles onto yours. The addon then carries a credential of the token and checks its expiry on each call, throwing UnauthorizedError when it is missing or expired, and writes an authenticate function for the Better Auth plugin.', more: { to: '/core/better-auth', label: 'Sign in with it' } },
  { group: SHIP, name: 'package.json', title: 'Export the generated folder', text: 'Publish dist. Its imports map sends #pikku/* to dist/.pikku, and its exports include the entry point and ./.pikku/* pointing at dist/.pikku/addon. Build with pikku all, then tsc and pikku dist, then publish.' },
  { group: SHIP, name: 'versions.pikku.json', title: 'Watch its contracts', text: 'The scaffold writes a version manifest. pikku versions check tells you a contract changed, and versions update records the new one.', more: { to: '/core/versioning', label: 'Read more about versioning' } },
], [[NAME, 'Naming it'], [FILES, 'Its files'], [TABLES, 'Its tables'], [WRITE, 'Writing it'], [SHIP, 'Shipping it']])

/* ── security: what the wiring decides, and what it does not ────────────── */

export const SECURITY_STORY: DeckItem[] = [
  { name: 'Session and scopes', title: 'Every call needs what you set', text: 'auth requires a session for every function in the addon, and scopes are required on top of each function’s own. They apply however the function is reached: by name, on a route, from a queue or as a tool. A wiring can only tighten; auth: false does not open a function that needs a session.', snippet: 'pa-addon-auth-scopes', focus: ['auth: true', 'scopes:'] },
  { name: 'Reachable from outside', title: 'Nothing is public until you say so', text: 'Installing an addon adds no public route. expose opens only functions the addon marked expose: true. A list narrows that, and a function the addon did not mark stays closed even if the list names it.', snippet: 'rt-addon-expose', focus: ['expose:'] },
  { name: 'Secrets', title: 'Its secret store answers for what it declared', text: 'Wired with nothing extra, as the shop wires Stripe, an addon’s secret store answers for the secrets it declared and refuses the rest. Credentials are narrowed the same way, and its files stay in its own folder.', snippet: 'shopStripeWiring', focus: ['package:'], main: true },
  { name: 'Other addons', title: 'It reaches only the addons you mapped', text: 'An addon’s call to another addon goes through the uses map on its wiring. A name you did not map, including another addon’s real name, is refused.', snippet: 'ad-uses', focus: ['uses:'] },
  { name: 'Variables', title: 'Your variables are not narrowed', text: 'An addon can read any of your variables, including any secret you keep in an environment variable. variableOverrides only points a name it reads at a different one of yours.', snippet: 'sec-addon-variables', focus: ['variableOverrides:'] },
  { name: 'Code you don’t trust', title: 'Run it on a server of its own', text: 'An addon wired with wireAddon runs in your process, with your process’s access: your database and other services as they are, environment variables, files and the network. Nothing stops its code reaching past what the wiring handed it. For code you would not run in your own app, use a remote addon: its code runs on its own server and gets only the calls you send it.', snippet: 'ea-addon-local-vs-remote', focus: ['wireRemoteAddon({'], more: { to: '/extend/remote', label: 'Remote addons' } },
]

const GRANT = 'grant'
const LOG = 'log'

export const SECURITY_SETTINGS = inGroups([
  { group: GRANT, name: 'secretGrants · credentialGrants', title: 'Let it read a little more', text: 'Extra secrets or credentials this instance may read, named as the addon reads them.', snippet: 'pa-addon-grants', focus: ['secretGrants:', 'credentialGrants:'] },
  { group: GRANT, name: 'secretOverrides', title: 'An override is a grant', text: 'The key of an override is a name the addon may read, so mapping STRIPE_SECRET_KEY lets it read that name, pointed at the secret you chose.', snippet: 'pa-addon-overrides', focus: ['secretOverrides:'] },
  { group: GRANT, name: 'contentBucket · contentGrants', title: 'Its folder, and what else it may touch', text: 'Everything it stores lands in its own folder of your file store. contentGrants adds paths, read or write.', snippet: 'pa-addon-content', focus: ['contentBucket:', 'contentGrants:'] },
  { group: LOG, name: 'globalSecrets · globalCredentials', title: 'Hand over the whole store, with a reason', text: 'For an admin addon that sets any secret. The value is the reason, and the build’s deploy analysis lists each addon given the whole store, with it.', snippet: 'pa-addon-globals', focus: ['globalSecrets:', 'globalCredentials:'] },
], [[GRANT, 'Lending it more'], [LOG, 'Giving it everything']])

/* ── remote: the CRM on its own server ──────────────────────────────────── */

export const REMOTE_STORY: DeckItem[] = [
  { name: 'Publish a contract', title: 'The addon says what it answers remotely', text: 'On the CRM’s own server, functions marked remote: true make up its remote contract, the typed client a caller gets. A call with the contract header reaches only those, even with a valid token.', snippet: 'ad-remote-contract', focus: ['expose: true', 'remote: true'], main: true },
  { name: 'Wire it', title: 'The shop names it and pins a version', text: 'wireRemoteAddon takes a name like wireAddon does, so the shop calls crm:contactGet as it would a local addon, and Pikku sends the call to serverUrl. A version range in package makes pikku all download the addon’s contract and record it in pikku-addons.lock, rather than installing the addon.', snippet: 'pa-addon-remote', focus: ['wireRemoteAddon({', 'package:', 'serverUrl:'], more: CONSUMING },
  { name: 'Authenticate', title: 'With a token you name', text: 'Each call carries a bearer token from the secret you named. If auth is set and the value is empty, the call is refused here rather than sent without a token. The token is never logged. Requests are not signed: the token over HTTPS is the whole credential.', snippet: 'pa-addon-remote', focus: ['auth:'] },
  { name: 'Per user', title: 'Or with each user’s own account', text: 'credentialId sends the signed-in user’s own credential for the CRM instead of one shared key.', snippet: 'ad-remote-per-user', focus: ['credentialId'] },
  { name: 'Limits', title: 'A deadline, and errors you can trust', text: 'A call is aborted after timeoutMs, 30 seconds by default. A failed call is rebuilt as one of your own errors and never passes the other server’s response body to your caller. expose decides what your own /rpc forwards to it.', snippet: 'ad-remote-limits', focus: ['expose:', 'timeoutMs:'] },
]

const WHERE = 'where'
const AUTH = 'auth'
const REACH = 'reach'

export const REMOTE_SETTINGS = inGroups([
  { group: WHERE, name: 'package', title: 'Pinned or installed', text: 'A range such as @acme/addon-crm@^1.0.0 is downloaded and locked. A bare name must be installed as a devDependency, because the code runs elsewhere.', snippet: 'ea-addon-local-vs-remote', focus: ['devDependencies', "package: '@acme/addon-crm'"] },
  { group: WHERE, name: 'serverUrl', title: 'Where it runs', text: 'The addon’s own deployment. A function instead of a string when it differs per environment.', snippet: 'pa-addon-remote', focus: ['serverUrl:'] },
  { group: AUTH, name: 'auth: { secretId }', title: 'One key for the whole app', text: 'Read from the secret you declared, and sent as the bearer token.', snippet: 'ea-remote-addon-secret', focus: ['secretId'] },
  { group: AUTH, name: 'auth: { credentialId }', title: 'Each user’s own', text: 'Read for the signed-in user. Without a user to read it for, the call fails rather than falling back to a shared key.', snippet: 'ea-remote-addon-credential', focus: ['credentialId'] },
  { group: REACH, name: 'expose', title: 'What your /rpc forwards', text: 'true forwards every contract function, a list only those named, and unset forwards none. Your own server-side calls are not affected.', snippet: 'ad-remote-limits', focus: ['expose:'] },
  { group: REACH, name: 'timeoutMs', title: 'How long a call may take', text: 'Milliseconds before the call is aborted and reported as a timeout.', snippet: 'ad-remote-limits', focus: ['timeoutMs:'] },
], [[WHERE, 'Where it is'], [AUTH, 'How calls authenticate'], [REACH, 'Limits']])

export const CONNECT_GOTCHAS: Gotcha[] = [
  { text: 'expose takes a list typed against the functions the addon publishes, and a name it does not publish fails the build with PKU343. It belongs to the wiring, so two wireAddon calls for one package can expose different things, and a deploy carries only what its wiring exposes. rpc.invoke from your own functions is not affected.', to: '/docs/pikku-cli/errors/pku343' },
  { text: 'expose controls what can be reached, not who may call it. An exposed function still runs its own auth and permissions, plus the wiring’s auth and scopes, so a sessionless function that nothing gates is public.' },
  { text: 'Scopes on a wiring apply to every function in the addon alike. The shop’s payments:charge covers Stripe refunds as well as charges, so treat that scope as a real boundary.', to: '/extend/security' },
]

export const REUSE_GOTCHAS: Gotcha[] = [
  { text: 'Tables are named after the wiring, so wire an addon under a different name and its declared tables no longer match the prefix. Choose the name when you write the addon, and document it.' },
  { text: 'A new column on an existing table comes over as ADD COLUMN. One that is NOT NULL with no default gets a REVIEW comment, because it cannot be applied to a table that already has rows until you decide what those rows get.' },
  { text: 'Order is Better Auth first, then the @pikku/kysely runtime tables, then addons, so an addon table may refer to the auth user table or a runtime table. Between addons it is the order they were wired, so an addon should not depend on another addon’s tables.' },
]

export const OVERVIEW_GOTCHAS: Gotcha[] = [
  { text: 'Pikku publishes two addons of its own beside the community ones. @pikku/addon-admin is administration as namespaced RPCs: users, roles and scopes, credentials, secrets and variables, feature flags, files, triggers, agent threads, workflow runs and the audit trail. It touches only services your app already has. Its admin:credential functions need globalCredentials on the wiring, with the reason in words, because administering credentials cannot be scoped to a declared set.', to: '/extend/security' },
  { text: '@pikku/addon-graph provides the graph:* steps that workflow graphs compose, so each graph does not need an addon of its own: array, data and transform helpers such as aggregate, sort, merge and pick, a branch, and an HTTP request.', to: '/wires/workflow' },
]

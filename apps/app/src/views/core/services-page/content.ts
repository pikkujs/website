import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'

/* Checked against the published @pikku/core 0.12.166, @pikku/cli 0.12.221 and @pikku/inspector 0.12.126: the
   generated pikkuServices and pikkuWireServices wrappers (shadowing warning, partial return type),
   core function-runner (singletonServicesOnly, merge order, closeWireServices), core services/secretless,
   the inspector's wire-service set (names on Services that SingletonServices lacks) and the generated services map. */

/** How cancelOrder gets its database and its queue, in the order it happens. */
export const STORY: DeckItem[] = [
  { name: 'The shared factory', title: 'Shared services are built once', text: 'pikkuServices takes your config and any services the host has already built, and returns the rest. Under pikku dev the host hands in a kysely bound to the local database, so the shop takes that one, and passes the host’s other services, queueService among them, straight through. Return your own over one the host passed and Pikku logs a warning, because the replacement starts empty.', snippet: 'shopServices', focus: ['pikkuServices(', ['if (!existingServices?.kysely)', 'const kysely'], '...(existingServices ?? {})'] },
  { name: 'Secrets, read here', title: 'Secrets stop at the factory', text: 'A factory may read secrets. Each comes back wrapped; reveal it as you construct the client that needs it, and hand your functions the client, never the key. Functions and permissions get their services without secrets: the generated types leave it out, and touching it at run time throws.', snippet: 'co-secret-client', focus: ['getSecret(', 'reveal())'], more: { to: '/core/secrets', label: 'Read more about secrets' } },
  { name: 'The function names them', title: 'cancelOrder says what it uses', text: 'cancelOrder destructures kysely and queueService from its first argument, so you can see what it depends on without reading the body. Pikku reads those names from your source. Taking services as one whole object fails pikku all, unless you turn that rule down in pikku.config.json.', snippet: 'cancelOrder', focus: ['func: async ({ kysely, queueService }'], more: { to: '/docs/pikku-cli/errors/pku410', label: 'What PKU410 means' } },
  { name: 'The per-call factory', title: 'Some services are built for each call', text: 'pikkuWireServices gets the shared services and the wire, which describes this call, and returns services for it alone; on a name clash the per-call one wins. Pikku runs it for a function that names a service declared on Services but not on SingletonServices. cancelOrder names only shared ones, so for it this step is skipped.', snippet: 'shopWireServices', focus: ['pikkuWireServices(', 'createInvocationAudit(', 'kysely: createAuditedKysely'] },
  { name: 'cancelOrder runs', title: 'Now cancelOrder runs', text: 'It restores the stock with kysely and queues an audit event with queueService. It never constructed either one.', snippet: 'cancelOrder', focus: [[".updateTable('item')", '.execute();'], ["queueService.add('audit-event'", '});']], main: true },
  { name: 'Closed after', snippet: 'co-wire-service-close', title: 'Per-call services are closed', text: 'When a call ends, every per-call service it built that has a close method is closed, and an error there is logged rather than thrown. Shared services stay up for the next call.' },
]

const FACT = 'the factories'
const TYPE = 'the types'
const GEN = 'what pikku all writes'
const CFG = 'in pikku.config.json'

/** What you write, declare, generate and set, grouped by where it lives. Not a sequence. */
const SETTINGS: DeckItem[] = [
  { group: FACT, name: 'pikkuServices', title: 'Build the shared services', text: 'Gets your config and the host’s services; returns yours. Import it from #pikku/setup, which Pikku generates with your own types.', snippet: 'shopServices', focus: ['pikkuServices(', 'return {'] },
  { group: FACT, name: 'existingServices', title: 'Take what the host built', text: 'Write existingServices?.emailService ?? new Yours() so the host’s instance wins when there is one and your own is used when there is not.', snippet: 'shopServices', focus: [['const emailService', '});']] },
  { group: FACT, name: 'pikkuWireServices', title: 'Build per-call services', text: 'Optional. Gets the shared services and the wire, and returns only what changes per call.', snippet: 'shopWireServices', focus: ['pikkuWireServices(', 'return { auditLog }'] },
  { group: TYPE, name: 'SingletonServices', snippet: 'shopSingletonServicesType', title: 'What lives for the whole app', text: 'Your own interface for the shared services. Pikku’s own keys, such as logger and queueService, are typed for you.' },
  { group: TYPE, name: 'Services', snippet: 'shopServicesType', title: 'What a function can name', text: 'Shared plus per-call. A function that names only shared ones skips the per-call factory, so give a per-call service a name only Services declares.' },
  { group: TYPE, name: 'Your own service', title: 'A plain class', text: 'A service is any object: a class you wrote, or a client from a library. There is no base class and no decorator.', snippet: 'co-service-interface', focus: [['export class LocalBookService', 'return this.books.get(id)']] },
  { group: GEN, name: 'requiredSingletonServices', title: 'Which services this build needs', text: 'pikku all writes pikku-services.gen.ts, with each shared service marked true or false from what your functions, middleware and permissions use. config, logger, variables, schema and secrets are always true. Services marked true are typed as present; the factory’s own return type is partial, so TypeScript will not tell you it forgot one.', snippet: 'cmd-sdk', more: { to: '/core/treeshaking', label: 'Read more about tree-shaking' } },
  { group: CFG, name: 'allowShadowedServices', snippet: 'cfg-shadowed-services', title: 'Replace a host service on purpose', text: 'Names of services your factory may replace without the warning.' },
  { group: CFG, name: 'lint.servicesNotDestructured', snippet: 'cfg-lint-destructure', title: 'Relax the destructuring rule', text: 'error by default, which fails the build. warn or off lets a function take services whole, at the cost of knowing what it uses.', more: { to: '/docs/pikku-cli/configuration#linting', label: 'Read more about linting' } },
]

/** The same settings, gathered under where each one lives. */
export const SETTING_GROUPS: DeckItem[] = [
  ['The factories', FACT],
  ['The types', TYPE],
  ['Generated by pikku all', GEN],
  ['In pikku.config.json', CFG],
].map(([title, group]) => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === group) }))

export const GOTCHAS: Gotcha[] = [
  { text: 'There is no injection container. Your factory builds everything; Pikku only hands the services out by name and closes the per-call ones.' },
  { text: 'The services map says what a build needs, but it does not stop your factory constructing the rest. Guard a heavy client with the map and import() it inside the branch, or every deployment still loads it.', to: '/core/treeshaking' },
  { text: 'Shared services are shared by every call, so they must hold nothing about one request, such as a user id or a session. That is what per-call services are for.' },
  { text: 'A WebSocket connection held by a Pikku server keeps its per-call services for the life of the connection, instead of building them per message. Serverless channel runners build and close them for each connect, message and disconnect.' },
]

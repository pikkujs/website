import type { DeckItem } from '@/components/Story/Deck'

/* Checked against the published @pikku/cli 0.12.221: utils/pikku-cli-config (the deploy keys and where grouping
   lives), utils/parse-cli-filters, deploy/analyzer/{analyzer,grouping}, deploy/resolve-deploy, deploy/bundler,
   commands/deploy-plan (compares against an empty state), and pikku all --backend and deploy plan run on the shop. */

const DEPLOY = { to: '/docs/deploy', label: 'Read more about deploying' }
const GROUPING = { to: '/docs/deploy#deployment-unit-grouping', label: 'Read more about grouping' }

/** What happens to the shop on its way to targeted deploys. */
export const STORY: DeckItem[] = [
  { name: 'Read every function', title: 'Pikku reads what each function uses', text: 'pikku all notes the services each function, middleware and permission destructures. In these three, getStatus names only the logger and the other two name the database. A function that takes its services whole fails the build, because then nobody can tell what it needs.', snippet: 'co-treeshake-wiring', focus: ['func: async ({ kysely })', 'func: async ({ kysely, auditLog })', 'func: async ({ logger })'], more: { to: '/docs/pikku-cli/errors/pku410', label: 'What PKU410 means' } },
  { name: 'Choose a backend', title: 'A backend says which functions it carries', text: 'pikku.config.json lists your backends, and each has a filter. The shop has one, api, with an empty filter, which carries every function.', snippet: 'cfg-backends', focus: ['"filter"'], more: DEPLOY },
  { name: 'Server or serverless', title: 'Each function gets a target', text: 'A function runs where its deploy setting says. Without one, it goes to a server if it uses a service listed under deploy.serverlessIncompatible, and otherwise to deploy.target. With neither set, that is serverless when you name a provider and a server when you don’t.', snippet: 'ts-deploy-server', focus: ["deploy: 'server'"], more: DEPLOY },
  { name: 'Cut into units', title: 'Functions that build the same services share a unit', text: 'By default, functions that use the same set of services become one deployment unit, named for that set. listItems and getProfile both use only the database, so they share svc-kysely; cancelOrder also queues work, so it gets svc-kysely-queue-service. A unit never mixes server and serverless functions.', snippet: 'cfg-grouping-strategy', main: true, more: GROUPING },
  { name: 'Build only what is marked', title: 'Your factory skips the rest', text: 'Codegen runs again for each unit, so its pikku-services.gen.ts marks only the services its functions use. The map does not rewrite your factory: read requiredSingletonServices, and import() a heavy client only inside the branch that needs it.', snippet: 'ts-lazy-services', focus: ['requiredSingletonServices.agentRunner', "await import('@pikku/ai-vercel')"] },
  { name: 'Plan', title: 'You see the units before anything ships', text: 'pikku deploy plan builds and bundles every unit into .deploy/ and lists what it holds. It does not read your cloud account: everything is listed as new. A unit that needs no model has the AI SDK packages replaced with empty stubs.', snippet: 'cmd-deploy-plan', more: DEPLOY },
  { name: 'Apply', title: 'Then ship it', text: 'pikku deploy apply ships to Cloudflare Workers, AWS Lambda through the Serverless Framework, Azure Functions, or a standalone build, the one shown here.', snippet: 'cmd-binary', more: DEPLOY },
]

const PICK = 'pick'
const WHERE = 'where'
const CUT = 'cut'
const RUN = 'run'

/** The settings behind a targeted deploy, grouped by the question they answer. */
const SETTINGS: DeckItem[] = [
  { group: PICK, name: 'backends', title: 'Name each thing you build', text: 'A project with a server declares its backends in pikku.config.json, each with its own filter. With more than one, each also needs its own dev port.', snippet: 'cfg-backends' },
  { group: PICK, name: 'tags · excludeTags', title: 'Keep or drop by tag', text: 'One backend drops everything tagged admin; another keeps only that.', snippet: 'cfg-filter-tags' },
  { group: PICK, name: 'tags', title: 'Where tags come from', text: 'Tags come from the function or from its wiring, and an addon’s wiring can tag all of its functions.', snippet: 'co-arch-tags', focus: ['tags:'] },
  { group: PICK, name: 'httpRoutes · httpMethods', title: 'Keep or drop by route', text: 'Route patterns such as /admin/* and methods such as GET, each with an exclude.', snippet: 'cfg-filter-routes' },
  { group: PICK, name: 'wires · names · directories', title: 'Keep or drop by kind, name or folder', text: 'The wire type a function is reached through, its name with * wildcards, or the folder it lives in.', snippet: 'cfg-filter-kinds' },
  { group: PICK, name: 'target', title: 'Keep only server or serverless', text: 'Keeps functions by the target they resolve to, so a backend can be the server-only half of an app.', snippet: 'cfg-filter-target' },
  { group: WHERE, name: 'deploy', title: 'Set a function’s target', text: 'serverless or server on the function itself.', snippet: 'ts-deploy-server', focus: ["deploy: 'server'"] },
  { group: WHERE, name: 'serverlessIncompatible', title: 'Services that need a server', text: 'Any function using one of these services is sent to a server target.', snippet: 'cfg-deploy-incompatible' },
  { group: WHERE, name: 'deploy.target', title: 'Where the rest go', text: 'The target for functions that set nothing and use nothing on that list. A backend can override it in its own deploy block.', snippet: 'cfg-deploy-target' },
  { group: CUT, name: 'grouping.strategy', title: 'How finely to cut', text: 'Set per backend. services, the default, gives one unit per set of services; function gives one unit per function; single puts every unmatched function in one unit named app.', snippet: 'cfg-grouping-strategy', more: GROUPING },
  { group: CUT, name: 'grouping.rules', title: 'Name your own units', text: 'Each rule names a unit and matches by tags, route patterns or an addon. The first rule that matches wins. A rule with none of the three is refused.', snippet: 'cfg-grouping-rules', more: GROUPING },
  { group: RUN, name: 'pikku all --backend', title: 'Build one backend', text: 'Runs codegen for the named backend’s filter. Without it, every declared backend is built.', snippet: 'cmd-build-backend' },
  { group: RUN, name: 'pikku deploy plan', title: 'See the units', text: 'Builds everything into .deploy/ without deploying. --backend plans one backend.', snippet: 'cmd-deploy-plan', more: DEPLOY },
  { group: RUN, name: 'pikku deploy apply', title: 'Ship them', text: 'Deploys through the provider you name with --provider or configure. With neither, it uses standalone.', snippet: 'cmd-binary', more: DEPLOY },
]

export const SETTING_GROUPS: DeckItem[] = [
  ['Which functions', PICK],
  ['Where they run', WHERE],
  ['How they are cut', CUT],
  ['Commands', RUN],
].map(([title, group]) => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === group) }))

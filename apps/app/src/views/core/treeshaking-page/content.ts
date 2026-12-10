import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'

/* Checked against the published @pikku/cli 0.12.221: utils/pikku-cli-config (the deploy keys and where grouping
   lives), utils/parse-cli-filters, deploy/analyzer/{analyzer,grouping}, deploy/resolve-deploy, deploy/bundler,
   commands/deploy-plan (compares against an empty state), and pikku all --backend and deploy plan run on the shop. */


/** What happens to the shop on its way to targeted deploys. */
export const STORY: DeckItem[] = [
  { name: 'Read every function', title: 'Pikku reads what each function uses', text: 'pikku all notes the services each function, middleware and permission destructures. In these three, getStatus names only the logger and the other two name the database. A function that takes its services whole fails the build, because then nobody can tell what it needs.', snippet: 'co-treeshake-wiring', focus: ['func: async ({ kysely })', 'func: async ({ kysely, auditLog })', 'func: async ({ logger })'], more: { to: '/docs/pikku-cli/errors/pku410', label: 'What PKU410 means' } },
  { name: 'Choose a backend', title: 'A backend says which functions it carries', text: 'pikku.config.json lists your backends, and each has a filter. The shop has one, api, with an empty filter, which carries every function.', snippet: 'cfg-backends', focus: ['"filter"'] },
  { name: 'Server or serverless', title: 'Each function gets a target', text: 'A function runs where its deploy setting says. Without one, it goes to a server if it uses a service listed under deploy.serverlessIncompatible, and otherwise to deploy.target. With neither set, that is serverless when you name a provider and a server when you don’t.', snippet: 'ts-deploy-server', focus: ["deploy: 'server'"] },
  { name: 'Cut into units', title: 'Functions that build the same services share a unit', text: 'By default, functions that use the same set of services become one deployment unit, named for that set. listItems and getProfile both use only the database, so they share svc-kysely; cancelOrder also queues work, so it gets svc-kysely-queue-service. A unit never mixes server and serverless functions.', snippet: 'cfg-grouping-strategy', main: true },
  { name: 'Build only what is marked', title: 'Your factory skips the rest', text: 'Codegen runs again for each unit, so its pikku-services.gen.ts marks only the services its functions use. The map does not rewrite code for you: the host’s platform services module reads requiredServices, and import()s a heavy client only inside the branch that needs it.', snippet: 'ts-lazy-services', focus: ["requiredServices.includes('agentRunner')", "await import('@pikku/ai-vercel')"] },
  { name: 'Plan', title: 'You see the units before anything ships', text: 'pikku deploy plan builds and bundles every unit into .deploy/ and lists what it holds. It does not read your cloud account: everything is listed as new. A unit that needs no model has the AI SDK packages replaced with empty stubs.', snippet: 'cmd-deploy-plan' },
  { name: 'Apply', title: 'Then ship it', text: 'pikku deploy apply ships to Cloudflare Workers, AWS Lambda through the Serverless Framework, Azure Functions, or a standalone build, the one shown here.', snippet: 'cmd-binary' },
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
  { group: CUT, name: 'grouping.strategy', title: 'How finely to cut', text: 'Set per backend. services, the default, gives one unit per set of services; function gives one unit per function; single puts every unmatched function in one unit named app.', snippet: 'cfg-grouping-strategy' },
  { group: CUT, name: 'grouping.rules', title: 'Name your own units', text: 'Each rule names a unit and matches by tags, route patterns or an addon. The first rule that matches wins. A rule with none of the three is refused.', snippet: 'cfg-grouping-rules' },
  { group: CUT, name: 'what a unit is keyed on', title: 'The services its functions name', text: 'Under the services strategy a function is keyed on the services its own body destructures, minus the ones every unit builds anyway: config, logger, variables, schema and secrets, and the per-call rpc, mcp, channel and userSession. Each unit is named for its set, such as svc-kysely, and records it as servicesKey in deployment-manifest.json. The target is part of the key, so a server unit gets a -server suffix and never merges with its serverless twin.' },
  { group: CUT, name: 'two targets in one unit', title: 'Grouping never moves a function', text: 'If a rule would put a serverless and a server function in one unit, the build fails naming both sides, instead of promoting the group to server. Give the server-target functions a rule of their own, or drop them from the unit. The services strategy cannot produce this, since the target is already in its key.' },
  { group: CUT, name: 'groupedBy · targetForcedBy', title: 'Why a unit is where it is', text: 'deployment-manifest.json records the decision as well as the outcome. groupedBy is the rule that put functions together, and targetForcedBy lists the serverlessIncompatible services that sent the unit to server. A missing field says something too: with no groupedBy the unit came from the strategy, and with no targetForcedBy its target was asked for, not forced.' },
  { group: RUN, name: '--result-file · --from-plan', title: 'Plan to a file, apply from it', text: 'pikku deploy plan --result-file writes the structured plan wherever you say, and apply takes --result-file too. pikku deploy apply --from-plan skips the rebuild and deploys from the build already in .deploy/<provider>.' },
  { group: RUN, name: 'pikku all --backend', title: 'Build one backend', text: 'Runs codegen for the named backend’s filter. Without it, every declared backend is built.', snippet: 'cmd-build-backend' },
  { group: RUN, name: 'pikku deploy plan', title: 'See the units', text: 'Builds everything into .deploy/ without deploying. --backend plans one backend.', snippet: 'cmd-deploy-plan' },
  { group: RUN, name: 'pikku deploy apply', title: 'Ship them', text: 'Deploys through the provider you name with --provider or configure. With neither, it uses standalone.', snippet: 'cmd-binary' },
]

export const SETTING_GROUPS: DeckItem[] = [
  ['Which functions', PICK],
  ['Where they run', WHERE],
  ['How they are cut', CUT],
  ['Commands', RUN],
].map(([title, group]) => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === group) }))

export const GOTCHAS: Gotcha[] = [
  { text: 'Grouping reads the services a function’s own body destructures. A service used only by its middleware or permissions does not split units, though it is still marked as needed.' },
  { text: 'The generated services map tells your factory what to build, but it does not remove your static imports. Only the AI SDKs, @cloudflare/puppeteer and the generated meta service are stubbed out for you. A factory that constructs everything unconditionally opts out: every unit builds every service.' },
  { text: 'Filters are ANDed across categories and ORed within one: a function must match every category you filter on, and any one value in a category is enough. Each has an exclude form, such as excludeTags. A route pattern matches exactly unless it starts or ends with *, and route filters only narrow HTTP wirings, so add wires to leave the other kinds out.' },
  { text: 'Filters live only in backends.<name>.filter in pikku.config.json. There are no --tags or --http-routes flags, and the top-level .pikku tree stays unfiltered.' },
  { text: 'Changing the strategy renames units, and a unit name is what a queue consumer, a scheduled task and a dependsOn point at. The manifest rewrites those for you, but anything holding a unit name outside it does not follow. Cloudflare deploys only add and update, so the previous generation of workers stays live until something removes it.' },
  { text: 'Grouping widens secret scope: every function in a unit can read every secret and credential the unit is granted. Prefer a carve-out to merging something that holds a secret the rest of the group has no business reading.' },
  { text: 'There is no automatic packing by bundle size. The shared framework code is in every unit, so clustering on it puts everything in one bin, and one new function would reshuffle the bins. Tags are the packing: pick boundaries that mean something to you, such as a domain, a secret scope or a deploy cadence.' },
]

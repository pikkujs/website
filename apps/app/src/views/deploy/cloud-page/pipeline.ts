import type { DeckItem } from '@/components/Story/Deck'

/* The build steps Cloudflare, AWS and Azure share (@pikku/cli deploy/build-pipeline.ts, analyzer/grouping.ts). */

export const DEPLOY_DOCS = { to: '/docs/deploy', label: 'Read more about deploying' }
export const TREESHAKE = { to: '/core/treeshaking', label: 'Read more about targeted deploys' }

/** Reading the project and cutting it into units. */
export const ANALYZE: DeckItem = {
  name: 'Read the project',
  gist: 'Functions, wirings, services',
  title: 'It reads which services each function uses',
  text: 'The build reads every function and every way it is wired, and which services each function’s body takes. The shop’s cancelOrder takes kysely and queueService, so whatever ends up running it needs a database and a queue, and nothing else.',
  snippet: 'cancelOrder',
  more: TREESHAKE,
}

export const GROUP: DeckItem = {
  name: 'Cut it into units',
  gist: 'By shared services, or your rules',
  title: 'Functions that need the same services share a unit',
  text: 'By default, functions that take the same set of services go into one unit. Rules can carve out or merge units by tag, addon or route, or you can ask for one unit per function. MCP servers, agents, WebSocket channels and workflows get units of their own, which call the function units when they need them.',
  more: { to: '/docs/deploy', label: 'Read more about grouping units' },
  snippet: 'cfg-grouping-rules',
}

export const CODEGEN: DeckItem = {
  name: 'Generate per unit',
  gist: 'Only that unit’s functions',
  title: 'Each unit gets its own generated code',
  text: 'The code that registers functions and wirings is generated again for each unit, filtered to the functions in it. It also records which services those functions need, so the unit only sets up a queue or a database when something in it uses one.',
  more: TREESHAKE,
  snippet: 'ts-lazy-services',
}

export const BUNDLE: DeckItem = {
  name: 'Bundle each one',
  gist: 'Minified, one bundle per unit',
  title: 'Each unit is bundled on its own',
  text: 'Every unit is bundled and minified separately, so it starts, fails and scales without the others. A unit that fails to build is reported by name and the deploy stops.',
  more: { to: '/docs/pikku-cli/tree-shaking', label: 'Read more about tree-shaking' },
}

export const CMD = 'the commands'
export const CONFIG = 'pikku.config.json'

/** The commands and config every cloud page shares; each page adds its own provider name and command prefix. */
export const sharedSettings = (provider: string, cmd: 'cf' | 'sls' | 'az'): DeckItem[] => [
  { group: CMD, name: `@pikku/deploy-${provider}`, title: 'Add the provider', text: 'Each provider is its own package, installed as a dev dependency because it only runs at build time.', more: DEPLOY_DOCS, snippet: `cmd-${cmd}-install` },
  { group: CMD, name: 'pikku deploy info', title: 'See the shape first', text: 'Lists the units with their routes, queues and schedules, and the secrets the app needs. It changes nothing.', more: DEPLOY_DOCS, snippet: 'cmd-deploy-info' },
  { group: CMD, name: 'pikku deploy plan', title: 'Build without shipping', text: `Runs the whole build into .deploy/${provider} and lists every unit, queue and schedule it would create, with the bundle sizes. It does not read what is already deployed, so it is not a diff against your account.`, more: DEPLOY_DOCS, snippet: `cmd-${cmd}-plan` },
  { group: CMD, name: '--backend', title: 'One backend at a time', text: 'Deploys only the named backend from pikku.config.json. Without it, every backend is built.', snippet: `cmd-${cmd}-backend` },
  { group: CONFIG, name: 'deploy.provider', title: 'Where it deploys', text: `Set it once instead of passing --provider every time. The template’s example config says standalone; write ${provider} for this one. A backend or frontend can override it in its own deploy setting.`, more: { to: '/docs/pikku-cli/configuration#deploy', label: 'Read more about the deploy config' }, snippet: 'cfg-deploy-provider' },
  { group: CONFIG, name: 'grouping', title: 'How the app is cut', text: 'Per backend. strategy is services (the default), function or single, and rules match by tag, addon or route, first match wins. Grouping also widens secrets: every function in a unit can read what that unit is given.', more: DEPLOY_DOCS, snippet: 'cfg-grouping-strategy' },
  { group: CONFIG, name: 'mangleIdentifiers', title: 'Readable errors', text: 'On by default. Turn it off so a deployed error names a function you can search for.', snippet: 'cfg-deploy-mangle' },
]

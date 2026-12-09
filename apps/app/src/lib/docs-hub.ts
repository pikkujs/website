import { source } from './source'

/**
 * The /docs hub. Rows name a page by URL; the title and description are read from that page's
 * frontmatter, so the hub can never drift from the docs and a row pointing at a missing page
 * fails the build. Only the external-to-docs rows (SDK, catalogues) carry their own text.
 *
 * `icon` is a wiring id (`w:http`) or a lucide name (`l:Layers`); `hue` picks the tile colour.
 */
export type Hue = 'clay' | 'moss' | 'ochre' | 'slate' | 'rose'
type RowSpec = { url: string; icon: string; hue: Hue; title?: string; description?: string }
type GroupSpec = { id: string; title: string; blurb: string; rows: RowSpec[] }

export const GROUPS: GroupSpec[] = [
  {
    id: 'build',
    title: 'Build',
    blurb: 'The pieces you write: functions, the wires that expose them, and what guards them.',
    rows: [
      { url: '/core/function', icon: 'l:Layers', hue: 'clay', title: 'Core features', description: 'Functions, services, middleware, sessions and errors' },
      { url: '/features', icon: 'w:rpc', hue: 'moss', title: 'Wiring', description: 'HTTP, WebSockets, queues, cron, CLI, MCP, agents and more' },
      { url: '/core/middleware', icon: 'l:ShieldCheck', hue: 'slate', title: 'Middleware', description: 'Code around a function, and the sign-in middleware built into @pikku/core' },
      { url: '/extend/reuse', icon: 'l:Package', hue: 'ochre', title: 'Addons', description: 'Create, install and ship packages of functions' },
      { url: '/clients/sdks', icon: 'l:AppWindow', hue: 'rose', title: 'Frontend', description: 'React hooks, UI packages and internationalization' },
    ],
  },
  {
    id: 'run',
    title: 'Run it',
    blurb: 'Where it lives: deploy targets and runtimes.',
    rows: [
      { url: '/core/treeshaking', icon: 'l:Rocket', hue: 'clay', title: 'Deploy', description: 'One codebase, cut into the units each target runs' },
      { url: '/deploy/existing-app', icon: 'l:Server', hue: 'moss', title: 'Runtimes', description: 'Node, Bun, serverless platforms, web frameworks and queue backends' },
    ],
  },
  {
    id: 'reference',
    title: 'Reference',
    blurb: 'Look something up: the CLI, every export, every service, every catalogue.',
    rows: [
      { url: '/cli', icon: 'w:cli', hue: 'clay', title: 'CLI reference', description: 'Every pikku command and flag, with its type, default and an example' },
      { url: '/api', icon: 'l:BookOpen', hue: 'moss', title: 'API reference', description: 'Every export you import, and every pikku.config.json key' },
      { url: '/core/built-in-services', icon: 'l:Boxes', hue: 'slate', title: 'Built-in services', description: 'Every service Pikku looks up by name, and where each one is stored' },
      { url: '/docs/pikku-cli/errors', icon: 'l:TriangleAlert', hue: 'rose' },
      { url: '/addons', icon: 'l:Puzzle', hue: 'ochre', title: 'Addons', description: 'One search for ready-made addons, and connectors you generate from an OpenAPI spec' },
    ],
  },
  {
    id: 'concepts',
    title: 'Why Pikku',
    blurb: 'The ideas behind it, for when you want the reasoning before the reference.',
    rows: [
      { url: '/features', icon: 'l:Lightbulb', hue: 'ochre', title: 'Features', description: 'What Pikku does, one page per feature' },
      { url: '/getting-started', icon: 'l:Workflow', hue: 'slate', title: 'Getting started', description: 'Create a project, run it, and what Pikku does not do' },
    ],
  },
]

/** Task rows: the question a developer actually has, and the one page that answers it. */
export const QUESTIONS: (RowSpec & { q: string })[] = [
  { q: 'How do I run a cron job?', url: '/wires/cron', title: 'Scheduled tasks', description: 'Run a function on a schedule, in your process or on the platform', icon: 'w:cron', hue: 'ochre' },
  { q: 'How do I process work in the background?', url: '/wires/queue', title: 'Queues', description: 'Hand slow work to a background worker, on BullMQ, pg-boss, NATS or SQS', icon: 'w:queue', hue: 'moss' },
  { q: 'How do I stream updates to the browser?', url: '/wires/http', title: 'Server-sent events', description: 'Stream messages to the browser from a GET route', icon: 'w:sse', hue: 'slate' },
  { q: 'How do I authenticate requests?', url: '/core/better-auth', title: 'Better Auth', description: 'Set sign-in up once, and every function knows who is calling', icon: 'l:KeyRound', hue: 'clay' },
  { q: 'How do I keep secrets out of my code?', url: '/core/secrets', title: 'Secrets and variables', description: 'Declare keys once, keep them typed and out of your functions', icon: 'l:Lock', hue: 'rose' },
  { q: 'How do I give AI agents access to my functions?', url: '/wires/mcp', title: 'MCP', description: 'Offer functions to AI clients as tools, resources and prompts', icon: 'w:mcp', hue: 'moss' },
  { q: 'How do I build a multi-step, durable workflow?', url: '/wires/workflow', title: 'Workflows', description: 'Multi-step runs that pick up where they stopped after a crash', icon: 'w:workflow', hue: 'slate' },
  { q: 'How do I generate an OpenAPI spec?', url: '/wires/http', title: 'OpenAPI', description: 'Write an OpenAPI file from your HTTP routes', icon: 'l:FileJson', hue: 'ochre' },
  { q: 'How do I test a function?', url: '/core/testing', title: 'Tests', description: 'Scenarios over the API or a browser, and direct calls in a unit test', icon: 'l:FlaskConical', hue: 'clay' },
  { q: 'How do I change a function without breaking clients?', url: '/core/versioning', title: 'Versioning', description: 'Keep old callers working when a function’s input or output changes', icon: 'l:GitCompare', hue: 'rose' },
  { q: 'What does this PKU error mean?', url: '/docs/pikku-cli/errors', icon: 'l:TriangleAlert', hue: 'rose' },
]

export type HubRowData = { url: string; title: string; description: string; icon: string; hue: Hue }
export type HubData = { wires: ChildRow[]; groups: { id: string; title: string; blurb: string; rows: HubRowData[] }[]; questions: (HubRowData & { q: string })[] }

const slugsOf = (url: string) => url.replace(/^\/docs\/?/, '').split('/').filter(Boolean)
const isDocs = (url: string) => url === '/docs' || url.startsWith('/docs/')

/** Resolves a docs URL to its page; throws (failing the build) if the page doesn't exist. */
const resolve = (url: string) => {
  const page = source.getPage(slugsOf(url))
  if (!page) throw new Error(`docs hub: no page at ${url}`)
  return page
}
const row = (r: RowSpec): HubRowData => {
  if (!isDocs(r.url)) {
    if (!r.title || !r.description) throw new Error(`docs hub: ${r.url} is outside /docs, so it needs a title and description`)
    return { url: r.url, title: r.title, description: r.description, icon: r.icon, hue: r.hue }
  }
  const page = resolve(r.url)
  const description = r.description ?? page.data.description ?? ''
  if (!description) throw new Error(`docs hub: ${r.url} has no description in its frontmatter`)
  return { url: r.url, title: r.title ?? page.data.title ?? '', description, icon: r.icon, hue: r.hue }
}
export const hubData = (): HubData => ({
  wires: childrenOf('/docs/wiring'),
  groups: GROUPS.map((g) => ({ id: g.id, title: g.title, blurb: g.blurb, rows: g.rows.map(row) })),
  questions: QUESTIONS.map(({ q, ...x }) => ({ ...row(x), q })),
})

/* ---- section hubs: the children of a folder, from the page tree ---- */

export type ChildRow = { url: string; title: string; description: string; count?: number; icon?: string }

const countPages = (n: any): number => (n.type === 'page' ? 1 : (n.index ? 1 : 0) + n.children.reduce((a: number, c: any) => a + countPages(c), 0))
const firstUrl = (n: any): string | undefined => (n.type === 'page' ? n.url : n.index?.url ?? n.children.map(firstUrl).find(Boolean))
// a section without an index page is the folder whose pages sit under `url`
const isFolderAt = (n: any, url: string) => (n.index ? n.index.url === url : !!firstUrl(n)?.startsWith(`${url}/`))
const findFolder = (nodes: any[], url: string): any =>
  nodes.reduce((hit: any, n: any) => hit ?? (n.type === 'folder' ? (isFolderAt(n, url) ? n : findFolder(n.children, url)) : undefined), undefined)

/** Rows for the children of the folder at `url`, in meta.json order. */
export const childrenOf = (url: string): ChildRow[] => {
  const root = source.getPageTree() as any
  const folder = url === '/docs' ? root : findFolder(root.children, url)
  if (!folder) return []
  const out: ChildRow[] = []
  // a section that is itself a long list (the ~90 PKU codes) is browsed on its own page, not as rows
  if (url !== '/docs/wiring' && folder.children.length > 40) return []
  for (const n of folder.children) {
    if (n.type === 'separator') continue
    const to = firstUrl(n)
    if (!to || to === url) continue
    const page = source.getPage(slugsOf(to))
    const own = n.type === 'folder' && n.index ? source.getPage(slugsOf(n.index.url)) : page
    out.push({
      url: to,
      title: typeof n.name === 'string' ? n.name : (own?.data.title ?? ''),
      description: own?.data.description ?? '',
      count: n.type === 'folder' ? countPages(n) : undefined,
      icon: typeof n.icon === 'string' ? n.icon : undefined,
    })
  }
  return out
}

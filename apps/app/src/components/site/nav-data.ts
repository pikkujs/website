import { AppWindow, Lock, LogIn, UserCog, Code2, Mail, ShieldCheck, Wrench, Shield, GitBranch, Scissors, Package, Key, Puzzle, Gauge, Cloud, Server, Globe, Box, Scale, FlaskConical, Users, Database } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { wireTypes, wireCategories, type WireCategory } from '@/data/wireTypes'

export type MenuEntry = { id: string; label: string; description: string; url: string; icon: LucideIcon | React.FC<{ className?: string; size?: number }> }

export const coreEntries: MenuEntry[] = [
  { id: 'function', label: 'Functions', description: 'One function, many ways in', url: '/core/function', icon: Code2 },
  { id: 'database', label: 'Database', description: 'Tables, migrations, typed queries', url: '/core/database', icon: Database },
  { id: 'services', label: 'Services', description: 'Service lookup with tree-shaking', url: '/core/services', icon: Wrench },
  { id: 'safety-net', label: 'Safety net', description: 'What the build catches before anything runs', url: '/core/safety-net', icon: ShieldCheck },
  { id: 'email', label: 'Email', description: 'Typed templates, your own provider', url: '/core/email', icon: Mail },
  { id: 'versioning', label: 'Versioning', description: 'Contract hashing & CI enforcement', url: '/core/versioning', icon: GitBranch },
]
/** What people run: the apps and the command line. CLI keeps its wire's name and icon. */
export const clientEntries: MenuEntry[] = [
  { id: 'apps', label: 'Apps', description: 'Web, desktop and mobile, typed end to end', url: '/clients/apps', icon: AppWindow },
  ...(wireTypes.filter((w) => w.url.startsWith('/clients/')) as MenuEntry[]),
]
export const securityEntries: MenuEntry[] = [
  { id: 'better-auth', label: 'Better Auth', description: 'Sign-in and sessions, set up first', url: '/core/better-auth', icon: LogIn },
  { id: 'permissions', label: 'Permissions', description: 'The checks before your code', url: '/core/security', icon: Shield },
  { id: 'scopes', label: 'Scopes and roles', description: 'What a caller may do', url: '/core/scopes', icon: UserCog },
  { id: 'secrets', label: 'Secrets', description: 'Typed keys and variables', url: '/core/secrets', icon: Key },
  { id: 'addon-security', label: 'Addon security', description: 'Who may call one, what it reads', url: '/core/addons#security', icon: Lock },
]
export const testingEntries: MenuEntry[] = [
  { id: 'testing', label: 'Tests', description: 'Features, scenarios and steps', url: '/core/testing', icon: FlaskConical },
  { id: 'virtual-users', label: 'Virtual users', description: 'An LLM uses your app, in character', url: '/core/virtual-users', icon: Users },
]
export const deploymentEntries: MenuEntry[] = [
  { id: 'deploy-cloudflare', label: 'Cloudflare Workers', description: 'One-command deploy to the edge', url: '/deploy/cloudflare', icon: Cloud },
  { id: 'deploy-serverless', label: 'AWS Serverless', description: 'Lambda + SQS + EventBridge (beta)', url: '/deploy/serverless', icon: Server },
  { id: 'deploy-azure', label: 'Azure Functions', description: 'HTTP, queue and timer triggers (beta)', url: '/deploy/azure', icon: Globe },
  { id: 'deploy-standalone', label: 'Standalone', description: 'One binary, frontend included, self-hosted', url: '/deploy/standalone', icon: Box },
]
export const platformEntries: MenuEntry[] = [
  { id: 'treeshaking', label: 'Tree-Shaking', description: 'Filter & deploy only what you need', url: '/core/treeshaking', icon: Scissors },
  { id: 'built-in-services', label: 'Built-in Services', description: 'Every interface & provider', url: '/core/built-in-services', icon: Package },
  { id: 'addons', label: 'Addons', description: 'Extend with npm packages', url: '/core/addons', icon: Puzzle },
  { id: 'benchmarks', label: 'Benchmarks', description: 'Real-world performance numbers', url: '/benchmarks', icon: Gauge },
]
/** Pages that sit in a wire category's column without being a wire. */
export const categoryExtras: Partial<Record<WireCategory, MenuEntry[]>> = {
  'AI & Orchestration': [
    { id: 'scorers', label: 'Scorers & Judges', description: 'Grade agent runs in tests and in production', url: '/wires/agent#scoring', icon: Scale },
  ],
}
export const menuColumns: { label: string; entries: MenuEntry[] }[] = [
  { label: 'Core', entries: coreEntries },
  { label: 'Clients', entries: clientEntries },
  { label: 'Security', entries: securityEntries },
  { label: 'Testing', entries: testingEntries },
  ...wireCategories.map((cat) => ({ label: cat as string, entries: [...(wireTypes.filter((w) => w.category === cat && !w.url.startsWith('/clients/')) as MenuEntry[]), ...(categoryExtras[cat] ?? [])] })),
  { label: 'Deployment', entries: deploymentEntries },
  { label: 'Platform', entries: platformEntries },
]

export const primaryLinks = [
  { to: '/docs', label: 'Docs' },
  { to: '/blog', label: 'Blog' },
  { to: '/api', label: 'API' },
  { to: '/addons', label: 'Addons' },
  { to: '/openapis', label: 'OpenAPIs' },
]

export const footerColumns = [
  { title: 'Product', items: [
    { label: 'Overview', to: '/' }, { label: 'Features', to: '/features' },
    { label: 'Benchmarks', to: '/benchmarks' }, { label: 'Pikku Studio (managed hosting)', to: 'https://pikkustudio.app' } ] },
  { title: 'Learn', items: [
    { label: 'Getting Started', to: '/getting-started' }, { label: 'Documentation', to: '/docs' }, { label: 'Wiring (HTTP, WS, Queues…)', to: '/docs/wiring/http' },
    { label: 'Runtimes', to: '/docs/runtimes/fastify-plugin' }, { label: 'CLI Reference', to: '/docs/pikku-cli' } ] },
  { title: 'Community', items: [
    { label: 'GitHub', to: 'https://github.com/pikkujs/pikku' }, { label: 'Blog', to: '/blog' }, { label: 'Addon catalogue', to: '/addons' } ] },
]

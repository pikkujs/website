import { Activity, AppWindow, Blocks, Bot, Braces, Box, Cloud, Code2, Database, FileUp, FlaskConical, Gauge, GitBranch, Globe, Key, Languages, Layers, LayoutGrid, Lock, LogIn, Mail, Package, Plug, Plus, Puzzle, Scale, Scissors, ScrollText, Server, Shield, ShieldCheck, ToggleRight, TriangleAlert, UserCog, Users, Webhook, Wrench } from 'lucide-react'
import type { FC } from 'react'
import { BotIcon, CLIIcon, CronIcon, GatewayIcon, HttpIcon, MCPIcon, QueueIcon, RPCIcon, TriggerIcon, WebSocketIcon, WorkflowIcon } from '@/components/WiringIcons'

/* The one place the features are grouped. The mega menu, the mobile sheet, /features and the homepage's group
   headings all read from here. The reading order of the pages themselves lives in PageBar.tsx and follows it. */

export type FeatureIcon = FC<{ className?: string; size?: number }>
export type MenuEntry = { id: string; label: string; description: string; url: string; icon: FeatureIcon; badge?: string }
export type GroupId = 'write' | 'platform' | 'addons' | 'data' | 'apps' | 'call' | 'safe' | 'test' | 'ship'
export type FeatureGroupData = {
  id: GroupId
  title: string
  /** A shorter title, where several sit in one row (the group links on /features). */
  short?: string
  /** The sentence under the title, on the homepage and /features. */
  text: string
  /** The group's pigment, as a token. */
  pig: string
  entries: MenuEntry[]
  /** Where a long group breaks into a second sub-column in the menu. */
  split?: number
}

const entry = (id: string, label: string, url: string, icon: FeatureIcon, description: string, badge?: string): MenuEntry => ({ id, label, url, icon, description, badge })

/** In the menu's reading order. */
export const featureGroups: FeatureGroupData[] = [
  {
    id: 'write', title: 'Write it once', pig: 'var(--color-clay)',
    text: 'The function is the unit. Everything else is handed to it or built on it.',
    entries: [
      entry('function', 'Functions', '/core/function', Code2, 'Write the logic once, with its input, output and checks, and call it from everything.'),
      entry('services', 'Services', '/core/services', Wrench, 'You build your database, mailer and clients, and each function names the ones it uses.'),
      entry('middleware', 'Middleware', '/core/middleware', Layers, 'Code around a function on the way in and out, on one function, a route, a tag or every call.'),
      entry('errors', 'Errors', '/core/errors', TriangleAlert, 'Throw a class and the caller gets its status, over HTTP, sockets, MCP, queues and workflows.'),
      entry('versioning', 'Versioning', '/core/versioning', GitBranch, 'Change what a function takes or returns without breaking callers who rely on the old shape.'),
      entry('coding-agents', 'Coding agents', '/core/coding-agents', Bot, 'Skills, a map of your project and a queue of changes, for the agent that writes your code.'),
    ],
  },
  {
    id: 'platform', title: 'Platform', pig: 'var(--hue-indigo)',
    text: 'What Pikku runs for you: webhooks in and out, email, the services it hands in, and builds that carry only what is used.',
    entries: [
      entry('webhooks', 'Webhooks', '/core/webhooks', Webhook, 'Take signed webhooks from Stripe and others through a queue, and send your own, signed and retried.'),
      entry('email', 'Email', '/core/email', Mail, 'Typed email templates with a version per language, sent from any function through your own provider.'),
      entry('files', 'Files', '/core/files', FileUp, 'Uploads sent straight to storage on a URL your function signs, kept on disk, in S3 or in B2.'),
      entry('built-in-services', 'Built-in Services', '/core/built-in-services', Package, 'The services Pikku looks up by name, and the implementations that ship for each.'),
      entry('treeshaking', 'Tree-Shaking', '/core/treeshaking', Scissors, 'Each deploy carries only the functions it serves and builds only the services they use.'),
    ],
  },
  {
    id: 'addons', title: 'Addons', pig: 'var(--hue-plum)',
    text: 'Packages of functions, wired in under a name. Someone else’s, your own, or running elsewhere.',
    entries: [
      entry('addon', 'Overview', '/extend', Puzzle, 'A package of functions, with the services and secrets they need, wired into your app under a name you choose.'),
      entry('addon-connectors', 'Connectors', '/extend/connectors', Plug, 'Ready-made integrations such as Stripe, or one generated from an OpenAPI spec.'),
      entry('addon-reuse', 'Your own', '/extend/reuse', Blocks, 'Package part of your app as an addon, and wire it into this app or the next.'),
      entry('addon-security', 'Security', '/extend/security', Lock, 'Who may call an addon and which of your secrets it reads. It is not a sandbox.'),
      entry('addon-remote', 'Remote', '/extend/remote', Server, 'Call an addon running on its own server, with a token you name and a contract it publishes.'),
      entry('addon-widgets', 'Widgets', '/extend#widgets', LayoutGrid, 'Addons that bring their own widgets into Pikku Studio.', 'Soon'),
    ],
  },
  {
    id: 'data', title: 'Database', pig: 'var(--color-ochre)',
    text: 'Declare your tables. The SQL, the types and the privacy marks follow from them.',
    entries: [
      entry('database', 'Database', '/core/database', Database, 'Declare your tables, and Pikku writes the migrations, types your queries and tracks personal data.'),
    ],
  },
  {
    id: 'apps', title: 'Build on top of it', short: 'Build on it', pig: 'var(--color-rose)',
    text: 'Clients generated and typed from your functions, and the web, desktop, mobile and command-line apps built on them.',
    entries: [
      entry('sdks', 'Typed SDKs', '/clients/sdks', Braces, 'Generated clients for HTTP, RPC, React, WebSockets, workflows and agents, checked against your functions.'),
      entry('apps', 'Apps', '/clients/apps', AppWindow, 'A React app on that client, packaged for desktop and phones with Tauri.'),
      entry('cli', 'CLI', '/clients/cli', CLIIcon, 'A command-line program made from your functions: run it on your machine, or against your server as a signed-in user.'),
      entry('translations', 'Translations', '/clients/translations', Languages, 'Every word on screen is a message with a key, and the CLI keeps each language complete.'),
    ],
  },
  {
    id: 'call', title: 'Call it from anywhere', short: 'Call it', pig: 'var(--color-slate)', split: 5,
    text: 'The same function answers each of these, with the same checks.',
    entries: [
      entry('http', 'HTTP', '/wires/http', HttpIcon, 'Give a function a method and a route, and path, query and body become one typed input.'),
      entry('websocket', 'WebSocket', '/wires/websocket', WebSocketIcon, 'Push changes to every open page over a connection that stays open.'),
      entry('rpc', 'RPC', '/wires/rpc', RPCIcon, 'Call a function by name, from another function or from your app through a typed client.'),
      entry('mcp', 'MCP', '/wires/mcp', MCPIcon, 'Offer your functions to AI clients as tools, resources and prompts.'),
      entry('gateway', 'Gateway', '/wires/gateway', GatewayIcon, 'Answer people in Slack, a web chat or another messaging platform with one function.', 'New'),
      entry('queue', 'Queue', '/wires/queue', QueueIcon, 'Hand slow work to a worker that runs it later, with retries and progress.'),
      entry('cron', 'Cron', '/wires/cron', CronIcon, 'Give a function a time of day with a cron line, and it runs on schedule.'),
      entry('trigger', 'Triggers', '/wires/trigger', TriggerIcon, 'Run a function when something outside your app happens.'),
      entry('agent', 'AI Agents', '/wires/agent', BotIcon, 'Agents that use your functions as tools, with the same checks on every call.', 'Alpha'),
      entry('workflow', 'Workflows', '/wires/workflow', WorkflowIcon, 'Multi-step runs that store each finished step, so a crash does not redo it.'),
    ],
  },
  {
    id: 'safe', title: 'Keep it safe', pig: 'var(--color-moss)',
    text: 'Who is calling, what they may do, and a build that refuses what is left open.',
    entries: [
      entry('better-auth', 'Better Auth', '/core/better-auth', LogIn, 'Set sign-in up once, and every function knows who is calling.'),
      entry('permissions', 'Permissions', '/core/security', Shield, 'Checks that run before your code, wherever the call came from.'),
      entry('scopes', 'Scopes and roles', '/core/scopes', UserCog, 'Name what can be done, group it into roles, and let functions ask for it.'),
      entry('audit', 'Audit', '/core/audit', ScrollText, 'Mark a function audit: true, and the events it writes are kept with who called it and how.'),
      entry('secrets', 'Secrets', '/core/secrets', Key, 'Declare the keys and variables your app needs, with secret values kept wrapped and out of your functions.'),
      entry('safety-net', 'Safety net', '/core/safety-net', ShieldCheck, 'The build catches open routes, undeclared scopes and changed contracts before anything runs.'),
    ],
  },
  {
    id: 'test', title: 'Test it', pig: 'var(--hue-teal)',
    text: 'Scripted checks, made-up people and graded agent answers, all run against the real app.',
    entries: [
      entry('testing', 'Tests', '/core/testing', FlaskConical, 'Write what a person does once, and run it over the API or in a real browser.'),
      entry('virtual-users', 'Virtual users', '/core/virtual-users', Users, 'Give a made-up person a goal, and an LLM uses your app as them and reports what broke.'),
      entry('scorers', 'Scorers & Judges', '/core/scorers', Scale, 'Grade your agents’ answers with code or a model, on live runs and in tests.'),
    ],
  },
  {
    id: 'ship', title: 'Ship it and watch it', short: 'Ship it', pig: 'var(--color-ochre)',
    text: 'Run it where you like, then see what it is doing.',
    entries: [
      entry('existing-app', 'Existing app', '/deploy/existing-app', Plus, 'Serve your functions from Express, Fastify or Bun, or use them from Next.js and TanStack Start.'),
      entry('deploy-standalone', 'Standalone', '/deploy/standalone', Box, 'Your API and web app compiled into one file that you copy to a machine and run.'),
      entry('deploy-cloudflare', 'Cloudflare Workers', '/deploy/cloudflare', Cloud, 'Your API deployed as Workers, with their queues, cron triggers and databases created for you.'),
      entry('deploy-serverless', 'AWS Serverless', '/deploy/serverless', Server, 'A serverless.yml and a bundle per Lambda, shipped with the Serverless Framework (beta).'),
      entry('deploy-azure', 'Azure Functions', '/deploy/azure', Globe, 'Azure Functions code with HTTP, queue and timer triggers, ready to publish (beta).'),
      entry('feature-flags', 'Feature flags', '/core/feature-flags', ToggleRight, 'Ship a feature switched off, roll it out to some accounts, and switch it off without a deploy.'),
      entry('analytics', 'Analytics and telemetry', '/core/analytics', Activity, 'Typed events recorded from any function, with consent, and every call exported over OpenTelemetry.'),
      entry('benchmarks', 'Benchmarks', '/benchmarks', Gauge, 'Express, Fastify, uWS and in-process fetch, measured side by side.'),
    ],
  },
]

export const featureGroup = (id: GroupId) => featureGroups.find((g) => g.id === id)!

export const primaryLinks = [
  { to: '/docs', label: 'Docs' },
  { to: '/blog', label: 'Blog' },
  { to: '/api', label: 'API' },
  { to: '/addons', label: 'Addons' },
]

export const footerColumns = [
  { title: 'Product', items: [
    { label: 'Overview', to: '/' }, { label: 'Features', to: '/features' },
    { label: 'Benchmarks', to: '/benchmarks' }, { label: 'Pikku Studio (managed hosting)', to: 'https://pikkustudio.app' } ] },
  { title: 'Learn', items: [
    { label: 'Getting Started', to: '/getting-started' }, { label: 'Documentation', to: '/docs' }, { label: 'Wiring (HTTP, WS, Queues…)', to: '/wires/http' },
    { label: 'Runtimes', to: '/deploy/existing-app' }, { label: 'CLI Reference', to: '/docs/pikku-cli' } ] },
  { title: 'Community', items: [
    { label: 'GitHub', to: 'https://github.com/pikkujs/pikku' }, { label: 'Blog', to: '/blog' }, { label: 'Addons', to: '/addons' } ] },
]

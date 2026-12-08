import type { StoryItem } from '@/components/Story/ScrollStory'
import type { Limit } from '@/components/Story/Limits'
import { ANALYZE, BUNDLE, CODEGEN, GROUP, sharedSettings } from '../cloud-page/pipeline'

const CF_DOCS = { to: '/docs/runtimes/cloudflare-functions', label: 'Read more about Cloudflare' }

/**
 * `pikku deploy apply --provider cloudflare`, in order (@pikku/cli build-pipeline.ts and runtime-verifier.ts,
 * @pikku/deploy-cloudflare adapter.ts, wrangler-toml.ts, runtime-profile.ts and deploy.ts).
 */
export const STORY: StoryItem[] = [
  ANALYZE,
  GROUP,
  CODEGEN,
  { name: 'Check the runtime', gist: 'Before anything is uploaded', title: 'It checks each unit can run on Workers', text: 'Before the real bundle, each unit is bundled once more against what Workers offers: nodejs_compat at the compatibility date the deploy uploads with. A unit that reaches a Node built-in Workers does not have fails the build there, naming the import, instead of failing at upload.', more: CF_DOCS },
  BUNDLE,
  { name: 'Write wrangler.toml', gist: 'One per Worker, with its bindings', title: 'Each Worker gets its config written for it', text: 'A wrangler.toml per unit lists exactly the bindings that unit needs: queues it sends to or consumes, cron triggers, D1 and R2, Workers AI where a unit uses it, and service bindings to the Workers it calls. Secrets appear only as commented names, never values.', more: CF_DOCS },
  { name: 'Create resources', gist: 'D1, R2 and queues', title: 'Shared resources are created first', text: 'D1 databases, R2 buckets and queues are created through the Cloudflare API, side by side, before any Worker needs them.' },
  { name: 'Upload Workers', gist: 'Dependencies first', title: 'Workers go up in dependency order', text: 'Workers with no service bindings are uploaded first, then the ones that call them, layer by layer, so a binding always points at a Worker that already exists.', main: true },
  { name: 'Wire triggers', gist: 'Consumers, crons, routes', title: 'Then queues and schedules are connected', text: 'Each queue gets its consumer Worker and each Worker its cron triggers, matching the wirings in your code. Last, the workers.dev routes are turned on.', snippet: 'wireQueue', more: { to: '/wires/queue', label: 'Read more about queues' } },
]

const ACCOUNT = 'your Cloudflare account'
const INSIDE = 'what runs where'

export const SETTINGS: StoryItem[] = [
  ...sharedSettings('cloudflare'),
  { group: ACCOUNT, name: 'CLOUDFLARE_ACCOUNT_ID', title: 'Which account', text: 'Read from the environment when you deploy. Without it and the token, apply stops before touching anything.' },
  { group: ACCOUNT, name: 'CLOUDFLARE_API_TOKEN', title: 'Permission to deploy', text: 'An API token allowed to manage Workers and the resources your app uses: queues, D1 and R2.' },
  { group: ACCOUNT, name: 'secrets', title: 'Set them yourself', text: 'The deploy never uploads secret values. pikku deploy info lists the ones the app needs; set each on its Worker, for example with wrangler secret put.' },
  { group: INSIDE, name: 'wireScheduler', title: 'Cron triggers', text: 'A scheduled task becomes a cron trigger on the Worker that holds its function.', snippet: 'wireScheduler', more: { to: '/wires/cron', label: 'Read more about cron' } },
  { group: INSIDE, name: 'workflows', title: 'One Durable Object per run', text: 'A workflow’s state lives in a Durable Object per run, so steps reach back to it without a database.', more: { to: '/wires/workflow', label: 'Read more about workflows' } },
  { group: INSIDE, name: 'channels', title: 'WebSockets that hibernate', text: 'A WebSocket channel runs on a Durable Object that uses Cloudflare’s WebSocket hibernation.', more: { to: '/wires/websocket', label: 'Read more about channels' } },
  { group: INSIDE, name: "deploy: 'server'", title: 'Functions that cannot run on Workers', text: 'Functions marked for a server, or that reach a service listed in serverlessIncompatible, are built as a Node container with a Dockerfile. The Cloudflare deploy skips them; run that container wherever you run containers.', more: { to: '/docs/deploy', label: 'Read more about server units' } },
]

export const LIMITS: Limit[] = [
  { text: 'Cloudflare gets the API only. A frontend has to set deploy: false or deploy somewhere else, or the deploy is refused.', to: '/core/apps' },
  { text: 'Deploys only add and update. A unit that disappears from your app stays live until you delete its Worker.' },
  { text: 'Secret values are never uploaded. Set them on each Worker yourself.' },
  { text: 'plan builds and lists what it would create. It does not compare against what is already in your account.' },
  { text: 'Workers run with nodejs_compat at compatibility date 2024-12-18 by default, where node:fs and node:os are not available.' },
  { text: 'Server-target functions are built as a container, but not deployed by this provider.' },
]

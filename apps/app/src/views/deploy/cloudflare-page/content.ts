import type { DeckItem } from '@/components/Story/Deck'
import { inGroups } from '@/components/Story/Timeline'
import { ANALYZE, BUNDLE, CMD, CODEGEN, CONFIG, GROUP, sharedSettings } from '../cloud-page/pipeline'


/**
 * `pikku deploy apply --provider cloudflare`, in order (@pikku/cli build-pipeline.ts and runtime-verifier.ts,
 * @pikku/deploy-cloudflare adapter.ts, wrangler-toml.ts, runtime-profile.ts and deploy.ts).
 */
export const STORY: DeckItem[] = [
  ANALYZE,
  GROUP,
  CODEGEN,
  { name: 'Check the runtime', gist: 'Before anything is uploaded', title: 'It checks each unit can run on Workers', text: 'Before the real bundle, each unit is bundled once more against what Workers offers: nodejs_compat at the compatibility date the deploy uploads with. A unit that reaches a Node built-in Workers does not have fails the build there, naming the import. A function that needs a real server says deploy: \'server\' and is kept out of the Workers.', snippet: 'ts-deploy-server' },
  { ...BUNDLE, snippet: 'cmd-cf-plan' },
  { name: 'Write wrangler.toml', gist: 'One per Worker, with its bindings', title: 'Each Worker gets its config written for it', text: 'A wrangler.toml per unit lists exactly the bindings that unit needs: queues it sends to or consumes, cron triggers, D1 and R2, Workers AI where a unit uses it, and service bindings to the Workers it calls. Secrets appear only as commented names, never values.', snippet: 'wireScheduler' },
  { name: 'Create resources', gist: 'D1, R2 and queues', title: 'Shared resources are created first', text: 'D1 databases, R2 buckets and queues are created through the Cloudflare API, side by side, before any Worker needs them.', snippet: 'wireQueue' },
  { name: 'Upload Workers', gist: 'Dependencies first', title: 'Workers go up in dependency order', text: 'Workers with no service bindings are uploaded first, then the ones that call them, layer by layer, so a binding always points at a Worker that already exists.', main: true, snippet: 'cmd-cf-apply' },
  { name: 'Wire triggers', gist: 'Consumers, crons, routes', title: 'Then queues and schedules are connected', text: 'Each queue gets its consumer Worker and each Worker its cron triggers, matching the wirings in your code. Last, the workers.dev routes are turned on.', more: { to: '/wires/queue', label: 'Read more about queues' }, snippet: 'cronWirings' },
]

const ACCOUNT = 'your Cloudflare account'
const INSIDE = 'what runs where'
const MANUAL = 'with your own wrangler config'

export const SETTINGS: DeckItem[] = [
  ...sharedSettings('cloudflare', 'cf'),
  { group: ACCOUNT, name: 'CLOUDFLARE_ACCOUNT_ID', title: 'Which account', text: 'Read from the environment when you deploy. Without it and the token, apply stops before touching anything.', snippet: 'cmd-cf-apply' },
  { group: ACCOUNT, name: 'CLOUDFLARE_API_TOKEN', title: 'Permission to deploy', text: 'An API token allowed to manage Workers and the resources your app uses: queues, D1 and R2.', snippet: 'cmd-cf-apply' },
  { group: ACCOUNT, name: 'secrets', title: 'Set them yourself', text: 'The deploy never uploads secret values. pikku deploy info lists the ones the app needs; set each on its Worker with wrangler.', snippet: 'cmd-cf-secret' },
  { group: INSIDE, name: 'wireScheduler', title: 'Cron triggers', text: 'A scheduled task becomes a cron trigger on the Worker that holds its function.', snippet: 'wireScheduler', more: { to: '/wires/cron', label: 'Read more about cron' } },
  { group: INSIDE, name: 'workflows', title: 'One Durable Object per run', text: 'A workflow’s state lives in a Durable Object per run, so steps reach back to it without a database.', more: { to: '/wires/workflow', label: 'Read more about workflows' }, snippet: 'checkoutWorkflow' },
  { group: INSIDE, name: 'channels', title: 'WebSockets that hibernate', text: 'A WebSocket channel runs on a Durable Object that uses Cloudflare’s WebSocket hibernation.', more: { to: '/wires/websocket', label: 'Read more about channels' }, snippet: 'channelWiring' },
  { group: INSIDE, name: "deploy: 'server'", title: 'Functions that cannot run on Workers', text: 'Functions marked for a server, or that reach a service listed in serverlessIncompatible, are built as a Node container with a Dockerfile. The Cloudflare deploy skips them; run that container wherever you run containers.', more: { to: '/core/treeshaking', label: 'Read more about server units' }, snippet: 'ts-deploy-server' },
  { group: MANUAL, name: '@pikku/cloudflare', title: 'Handlers for a Worker you manage', text: 'runFetch(request) answers HTTP, and runScheduled(controller) runs the scheduled task whose schedule is the same string as the cron trigger that fired. Import the generated bootstrap, and wrap env in a LocalVariablesService so Pikku reads its variables from it.' },
  { group: MANUAL, name: 'CloudflareWebSocketHibernationServer', title: 'WebSockets on a Durable Object', text: 'Extend it and override getParams to return the singleton services and createWireServices, bind the class as a Durable Object, and pass its stub as the second argument to runFetch. Without that, a WebSocket upgrade gets a 426. There is no event hub on Cloudflare.' },
  { group: MANUAL, name: 'CloudflareQueueService', title: 'Queues, by binding name', text: 'From @pikku/cloudflare/queue. It builds each queue’s binding name from the queue name in upper snake case, so my-jobs is env.MY_JOBS. Cloudflare Queues keep no results, so a job cannot be looked up.' },
  { group: MANUAL, name: '@pikku/cloudflare/d1', title: 'Workflows and agent storage on D1', text: 'createD1Kysely makes a Kysely instance over a D1 binding. CloudflareWorkflowService and the agent storage services run on it and create their tables on init. The workflow service takes the lease service, so register the same instance as leaseService.' },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(SETTINGS, [
  [CMD, 'The commands'],
  [CONFIG, 'pikku.config.json'],
  [ACCOUNT, 'Your Cloudflare account'],
  [INSIDE, 'What runs where'],
  [MANUAL, 'With your own wrangler config'],
])

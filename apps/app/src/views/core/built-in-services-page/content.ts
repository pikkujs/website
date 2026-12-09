import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'

/* Availability checked against @pikku/cli 0.12.221 (pikku dev); interfaces are generated from @pikku/core 0.12.166. */

const BASE = 'always there'
const CALLS = 'checking calls'
const WAIT = 'work that waits'
const OUT = 'files, mail and accounts'
const AI = 'AI'
const REC = 'records and runtime'
const MORE = 'more keys'
const STORE = 'where they are kept'


/** Each key Pikku looks up, with the interface you call. The code is the published one, cut from @pikku/core. */
const SERVICES: DeckItem[] = [
  { group: BASE, name: 'config', title: 'Your config', text: 'Whatever your config factory returns, on top of what core expects.', snippet: 'api-config' },
  { group: BASE, name: 'logger', title: 'Logging', text: 'Provided by pikku dev. Call it from any function.', snippet: 'api-logger' },
  { group: BASE, name: 'variables', title: 'Plain settings', text: 'Read settings that are not secret.', snippet: 'api-variables' },
  { group: BASE, name: 'secrets', title: 'The secret store', text: 'Read, write and rotate secrets. pikku dev hands in a vault when you have one configured.', snippet: 'api-secrets' },
  { group: CALLS, name: 'schema', title: 'Input and output validation', text: 'Pikku calls this for you; you rarely call it yourself.', snippet: 'api-schema' },
  { group: CALLS, name: 'jwt', title: 'Signing tokens', text: 'Sign, verify and decode tokens. You supply this one.', snippet: 'api-jwt' },
  { group: CALLS, name: 'sessionStore', title: 'Keeping sessions', text: 'Where sessions are kept between calls. You supply this one.', snippet: 'api-session-store' },
  { group: CALLS, name: 'rateLimitService', title: 'Counting calls', text: 'Pikku calls this when a function has a rate limit. You supply this one.', snippet: 'api-rate-limit' },
  { group: WAIT, name: 'queueService', title: 'Background jobs', text: 'Provided by pikku dev, in memory. Add a job by queue name.', snippet: 'api-queue' },
  { group: WAIT, name: 'schedulerService', title: 'Delayed and repeated calls', text: 'Provided by pikku dev, in memory. Call a function later.', snippet: 'api-scheduler' },
  { group: WAIT, name: 'workflowService', title: 'Durable workflows', text: 'Provided by pikku dev: in your database when it has the tables, otherwise in memory. Shown here are the calls you make; the interface has more, for runtimes.', snippet: 'api-workflow' },
  { group: OUT, name: 'content', title: 'Files', text: 'Provided by pikku dev, on local disk. Sign, read, write and delete files.', snippet: 'api-content' },
  { group: OUT, name: 'emailService', title: 'Sending email', text: 'Provided by pikku dev, which sends nothing and logs instead.', snippet: 'api-email', more: { to: '/docs/api/email-service', label: 'The EmailService interface' } },
  { group: OUT, name: 'credentialService', title: 'Per-user keys and OAuth', text: 'Provided by pikku dev. Store and read each user’s credentials.', snippet: 'api-credentials' },
  { group: OUT, name: 'webhookService', title: 'Outgoing webhooks', text: 'Provided by pikku dev, delivering through the queue.', snippet: 'api-webhooks', more: { to: '/core/webhooks', label: 'Read more about webhooks' } },
  { group: AI, name: 'agentRunner', title: 'Running agents', text: 'Provided by pikku dev when your project has agents.', snippet: 'api-agent-runner', more: { to: '/wires/agent', label: 'Read more about agents' } },
  { group: AI, name: 'agentStorage', title: 'Agent conversations', text: 'Provided by pikku dev when there is a database.', snippet: 'api-agent-storage', more: { to: '/wires/agent', label: 'Read more about agents' } },
  { group: REC, name: 'audit', title: 'The audit trail', text: 'Where audit events are written. You supply this one.', snippet: 'api-audit', more: { to: '/core/audit', label: 'Read more about audit' } },
  { group: REC, name: 'deploymentService', title: 'Finding other deployments', text: 'How one deployment finds another. You supply this one.', snippet: 'api-deployment' },
  { group: REC, name: 'tracer', title: 'Traces', text: 'Provided by pikku dev when telemetry is on.', snippet: 'api-tracer' },
  { group: MORE, name: 'featureFlags', title: 'Switching features', text: 'Where flags are read from. Leave it out and every declared flag resolves as open.' },
  { group: MORE, name: 'metaService', title: 'The generated metadata', text: 'Lets code read the generated .pikku metadata at runtime. Without it, nothing can.' },
  { group: MORE, name: 'eventHub', title: 'Channel broadcast', text: 'Carries a channel message to subscribers on every process. Without it, only the process holding the socket hears it.' },
  { group: MORE, name: 'workflowRunService · agentRunState · agentRunService', title: 'Reading runs, and approvals', text: 'workflowRunService and agentRunService are read-only queries over runs and threads, for run views. agentRunState keeps an agent run’s lifecycle and the tool approvals waiting for a person, and the Kysely storage services implement it beside agentStorage, so one instance serves both keys.' },
  { group: MORE, name: 'aiEmbedding', title: 'Embeddings', text: 'embedDocuments at index time and embedQuery at query time, because several models encode the two differently. The model is fixed on the service, so an index cannot end up holding vectors from two models.' },
  { group: MORE, name: 'virtualUserRunStore', title: 'Where virtual-user runs are recorded', text: 'The only trace a run leaves. Without it, starting a run throws. virtualUserScheduleStore holds each person’s cadence, and leaving it out means they only run when asked.' },
  { group: MORE, name: 'leaseService', title: 'Named leases', text: 'One holder at a time for a key, which the workflow engine uses to keep a single orchestrator per run, and your own code can too. A lease is not a mutex: it ends when released or when it runs out, so a holder that stalls loses it without knowing. Check the lease’s token, which rises each time the key changes hands, before a write that must not come from a stale holder. holdLease, from @pikku/core/services, keeps a lease of 30 seconds unless you say otherwise and renews it every 10, so a crashed holder blocks others for up to 30.' },
  { group: MORE, name: 'coverageService', title: 'Coverage', text: 'The V8 collector behind pikku dev --coverage. Development only; nothing in a deployed app looks for it.' },
  { group: MORE, name: 'a browser service', title: 'A browser to drive', text: '@pikku/browser has LocalBrowserService, which keeps launched browsers in an in-process pool: acquire reuses an idle session, launch always starts one, and release returns it warm until keepAlive runs out. It uses puppeteer-core, so nothing downloads a Chromium. Give it to your functions under a name you choose. Scenario browser steps use their own driver and need no service.' },
  { group: STORE, name: '@pikku/kysely', title: 'On a SQL database', text: 'The widest set: stores for agents and their runs, channels and the event hub, workflows, deployments, secrets, credentials, sessions, scopes, feature flags, webhooks sent and received, triggers, rate limits, cache, audit, analytics and virtual-user runs. The dialect packages, kysely-postgres, kysely-mysql, kysely-sqlite, kysely-node-sqlite and kysely-bun-sqlite, make the connection and add their own workflow, lease, deployment, agent, channel, event hub and secret services.' },
  { group: STORE, name: '@pikku/kysely-postgres', title: 'On Postgres', text: 'PgEventHubRelay carries channel messages between instances over LISTEN/NOTIFY, so you need no Redis, and PikkuKysely makes the connection. Behind a transaction-mode pooler such as pgBouncer, set prepare: false in the pool options. Postgres caps a NOTIFY payload at 8 kB, so publish an id and fetch the record.' },
  { group: STORE, name: '@pikku/kysely-sqlite', title: 'On SQLite', text: 'KyselyLeaseService reads the clock of the process that asks, so it is only safe when every process shares one host. On Postgres use PgKyselyLeaseService, and on MySQL MySQLKyselyLeaseService, which go by the database’s clock.' },
  { group: STORE, name: '@pikku/redis', title: 'On Redis', text: 'Channels, the event hub, deployments, workflows, run queries, secrets, sessions, leases, rate limits and cache. It has no agent storage or agent run state, so keep those in a SQL database or MongoDB. RedisSessionStore takes a TTL in seconds as its third argument, and without one sessions never expire.' },
  { group: STORE, name: '@pikku/mongodb', title: 'On MongoDB', text: 'Channels, the event hub, workflows, deployments, agent storage and runs, secrets and sessions. It ships no lease service, so pair it with InMemoryLeaseService when only one process runs. Services create their collections in init(), except the two run-query services, which read what the others made.' },
  { group: STORE, name: '@pikku/aws-services', title: 'On AWS', text: 'S3Content for files, AWSSecrets for secrets and SQSQueueService for queues. The secrets and queue ones have limits, listed below.' },
]

export const SERVICE_GROUPS: DeckItem[] = [
  ['Always there', BASE],
  ['Checking calls', CALLS],
  ['Work that waits', WAIT],
  ['Files, mail and accounts', OUT],
  ['AI', AI],
  ['Records and runtime', REC],
  ['More keys', MORE],
  ['Where they are kept', STORE],
].map(([title, group]) => ({ name: title, title, text: '', parts: SERVICES.filter((p) => p.group === group) }))

export const GOTCHAS: Gotcha[] = [
  { text: 'You never construct these services, and Pikku ships no email provider. The local email service only logs, so sending real mail means putting your provider behind the interface.' },
  { text: 'The in-memory queue, scheduler, workflow and credential services lose everything on restart and are not shared between processes. Use them for development.' },
  { text: 'Each backend has its own limits. Swapping one changes what the feature can do, not the code that calls it.' },
  { text: 'The default webhook service sends through the queue and keeps no history. Its delivery reads answer empty, and only recording an attempt throws, so the console does not break for an app that has not opted in to persistence.', to: '/core/webhooks' },
  { text: 'Input validation comes from @pikku/schema-ajv on Node and Bun, which checks formats such as email and date-time and does not coerce, so "42" is not accepted where a number is declared. On Cloudflare Workers use @pikku/schema-cfworker, which avoids the Node-only APIs.' },
  { text: 'AWSSecrets is read-only: setSecret and deleteSecret throw. SQSQueueService supports standard queues only, delays a job by at most 900 seconds, and cannot report a job’s status or result, because getJob throws.', to: '/core/secrets' },
]

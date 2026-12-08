import type { DeckItem } from '@/components/Story/Deck'

/* Availability checked against @pikku/cli 0.12.221 (pikku dev); interfaces are generated from @pikku/core 0.12.166. */

const api = (page: string, what: string) => ({ to: `/docs/api/${page}`, label: `The ${what} interface` })

const BASE = 'always there'
const CALLS = 'checking calls'
const WAIT = 'work that waits'
const OUT = 'files, mail and accounts'
const AI = 'AI'
const REC = 'records and runtime'


/** Each key Pikku looks up, with the interface you call. The code is the published one, cut from @pikku/core. */
const SERVICES: DeckItem[] = [
  { group: BASE, name: 'config', title: 'Your config', text: 'Whatever your config factory returns, on top of what core expects.', snippet: 'api-config' },
  { group: BASE, name: 'logger', title: 'Logging', text: 'Provided by pikku dev. Call it from any function.', snippet: 'api-logger', more: api('logger', 'Logger') },
  { group: BASE, name: 'variables', title: 'Plain settings', text: 'Read settings that are not secret.', snippet: 'api-variables', more: api('variables-service', 'VariablesService') },
  { group: BASE, name: 'secrets', title: 'The secret store', text: 'Read, write and rotate secrets. pikku dev hands in a vault when you have one configured.', snippet: 'api-secrets', more: api('secret-service', 'SecretService') },
  { group: CALLS, name: 'schema', title: 'Input and output validation', text: 'Pikku calls this for you; you rarely call it yourself.', snippet: 'api-schema', more: api('schema-service', 'SchemaService') },
  { group: CALLS, name: 'jwt', title: 'Signing tokens', text: 'Sign, verify and decode tokens. You supply this one.', snippet: 'api-jwt', more: api('jwt-service', 'JWTService') },
  { group: CALLS, name: 'sessionStore', title: 'Keeping sessions', text: 'Where sessions are kept between calls. You supply this one.', snippet: 'api-session-store', more: api('session-store', 'SessionStore') },
  { group: CALLS, name: 'rateLimitService', title: 'Counting calls', text: 'Pikku calls this when a function has a rate limit. You supply this one.', snippet: 'api-rate-limit' },
  { group: WAIT, name: 'queueService', title: 'Background jobs', text: 'Provided by pikku dev, in memory. Add a job by queue name.', snippet: 'api-queue', more: api('queue-service', 'QueueService') },
  { group: WAIT, name: 'schedulerService', title: 'Delayed and repeated calls', text: 'Provided by pikku dev, in memory. Call a function later.', snippet: 'api-scheduler', more: api('scheduler-service', 'SchedulerService') },
  { group: WAIT, name: 'workflowService', title: 'Durable workflows', text: 'Provided by pikku dev: in your database when it has the tables, otherwise in memory. Shown here are the calls you make; the interface has more, for runtimes.', snippet: 'api-workflow', more: api('workflow-service', 'WorkflowService') },
  { group: OUT, name: 'content', title: 'Files', text: 'Provided by pikku dev, on local disk. Sign, read, write and delete files.', snippet: 'api-content', more: api('content-service', 'ContentService') },
  { group: OUT, name: 'emailService', title: 'Sending email', text: 'Provided by pikku dev, which sends nothing and logs instead.', snippet: 'api-email', more: api('email-service', 'EmailService') },
  { group: OUT, name: 'credentialService', title: 'Per-user keys and OAuth', text: 'Provided by pikku dev. Store and read each user’s credentials.', snippet: 'api-credentials', more: api('credential-service', 'CredentialService') },
  { group: OUT, name: 'webhookService', title: 'Outgoing webhooks', text: 'Provided by pikku dev, delivering through the queue.', snippet: 'api-webhooks', more: api('webhook-service', 'WebhookService') },
  { group: AI, name: 'agentRunner', title: 'Running agents', text: 'Provided by pikku dev when your project has agents.', snippet: 'api-agent-runner', more: api('ai-services', 'AI') },
  { group: AI, name: 'agentStorage', title: 'Agent conversations', text: 'Provided by pikku dev when there is a database.', snippet: 'api-agent-storage', more: api('ai-services', 'AI') },
  { group: REC, name: 'audit', title: 'The audit trail', text: 'Where audit events are written. You supply this one.', snippet: 'api-audit', more: api('audit-service', 'AuditService') },
  { group: REC, name: 'deploymentService', title: 'Finding other deployments', text: 'How one deployment finds another. You supply this one.', snippet: 'api-deployment', more: api('deployment-service', 'DeploymentService') },
  { group: REC, name: 'tracer', title: 'Traces', text: 'Provided by pikku dev when telemetry is on.', snippet: 'api-tracer' },
]

export const SERVICE_GROUPS: DeckItem[] = [
  ['Always there', BASE],
  ['Checking calls', CALLS],
  ['Work that waits', WAIT],
  ['Files, mail and accounts', OUT],
  ['AI', AI],
  ['Records and runtime', REC],
].map(([title, group]) => ({ name: title, title, text: '', parts: SERVICES.filter((p) => p.group === group) }))

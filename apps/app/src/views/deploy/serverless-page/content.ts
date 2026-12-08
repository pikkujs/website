import type { StoryItem } from '@/components/Story/ScrollStory'
import type { Limit } from '@/components/Story/Limits'
import { ANALYZE, BUNDLE, CODEGEN, GROUP, sharedSettings } from '../cloud-page/pipeline'

const AWS_DOCS = { to: '/docs/runtimes/aws-lambda', label: 'Read more about AWS Lambda' }

/**
 * `pikku deploy apply --provider serverless`, in order, then the Serverless Framework deploy you run
 * (@pikku/cli build-pipeline.ts and deploy-apply.ts, @pikku/deploy-serverless adapter.ts and serverless-yml.ts).
 */
export const STORY: StoryItem[] = [
  ANALYZE,
  GROUP,
  CODEGEN,
  BUNDLE,
  { name: 'Write serverless.yml', gist: 'One file for the whole app', title: 'One serverless.yml describes every Lambda', text: 'A single serverless.yml for Serverless Framework v4 lists one Lambda per unit, each packaged on its own with just its bundle. The defaults are Node.js 20, 256 MB and a 30 second timeout; stage and region come from --stage and --region when you deploy.', main: true, more: AWS_DOCS },
  { name: 'Routes', gist: 'HTTP API events', title: 'HTTP routes become HTTP API events', text: 'Each route is an httpApi event on the Lambda that holds its function, with route parameters rewritten to API Gateway’s form. CORS is on. Units with no routes of their own get an internal path that MCP servers, agents and workflows use to call them.', snippet: 'httpSingleRoute', more: { to: '/wires/http', label: 'Read more about HTTP' } },
  { name: 'Queues', gist: 'SQS, with a dead-letter queue', title: 'Queues become SQS', text: 'Each queue becomes an SQS queue with its own dead-letter queue: a message goes there after three failed receives and is kept for 14 days. The consumer takes batches of ten, and only the failed messages in a batch are retried.', snippet: 'wireQueue', more: { to: '/wires/queue', label: 'Read more about queues' } },
  { name: 'Schedules', gist: 'EventBridge cron', title: 'Cron schedules become EventBridge rules', text: 'Each scheduled task becomes a schedule event, with your five-field cron rewritten into AWS’s format.', snippet: 'wireScheduler', more: { to: '/wires/cron', label: 'Read more about cron' } },
  { name: 'Secrets and access', gist: 'SSM references, IAM statements', title: 'Secrets stay in SSM, access stays narrow', text: 'Each secret is a reference to an SSM parameter named after the project, stage and secret, so no value is written into the file. IAM statements allow sending to your queues, invoking the app’s own Lambdas and using its bucket, and are only added when the app has them.' },
  { name: 'You deploy it', gist: 'The Serverless Framework ships it', title: 'Then the Serverless Framework ships it', text: 'Pikku stops at a finished build: apply prints Build complete and where it wrote it. You run the Serverless Framework’s deploy on the generated files with your own AWS credentials, so you can read and commit the serverless.yml first.', main: true, more: AWS_DOCS },
]

const GENERATED = 'in the generated file'
const LOCAL = 'running it locally'

export const SETTINGS: StoryItem[] = [
  ...sharedSettings('serverless'),
  { group: GENERATED, name: 'channels', title: 'WebSockets', text: 'A WebSocket channel becomes three Lambdas on API Gateway’s WebSocket API: connect, disconnect and the default route.', more: { to: '/wires/websocket', label: 'Read more about channels' } },
  { group: GENERATED, name: 'object storage', title: 'An S3 bucket', text: 'If any function uses object storage, an S3 bucket is declared per stage and its name handed to the units that use it.' },
  { group: GENERATED, name: 'variables', title: 'Plain settings', text: 'Variables are read from the custom section of serverless.yml, which starts out empty for you to fill in.' },
  { group: LOCAL, name: 'serverless-offline', title: 'The whole stack on your machine', text: 'The file lists serverless-offline, set to HTTP on port 4003, WebSockets on 4004 and Lambda on 4005.' },
  { group: LOCAL, name: 'serverless-offline-sqs', title: 'Queues locally', text: 'Added when the app has queues, pointed at an ElasticMQ endpoint on port 9324 and creating the queues it needs.' },
]

export const LIMITS: Limit[] = [
  { text: 'The AWS provider is in beta. The core flow works; custom domains and more than one region are not generated yet.', to: '/docs/deploy#aws-lambda' },
  { text: 'Pikku does not run the AWS deploy. It writes serverless.yml and the bundles, and the Serverless Framework ships them.' },
  { text: 'AWS gets the API only. A frontend has to set deploy: false or deploy somewhere else, or the deploy is refused.', to: '/core/apps' },
  { text: 'Secrets must already exist in SSM Parameter Store under the project and stage before you deploy.' },
  { text: 'The generated handlers log JSON to the console. OTLP traces are exported by pikku serve and standalone builds, not by Lambda units.' },
]

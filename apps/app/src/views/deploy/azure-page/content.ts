import type { StoryItem } from '@/components/Story/ScrollStory'
import type { Limit } from '@/components/Story/Limits'
import { ANALYZE, BUNDLE, CODEGEN, GROUP, sharedSettings } from '../cloud-page/pipeline'

const AZ_DOCS = { to: '/docs/runtimes/azure-functions', label: 'Read more about Azure Functions' }

/**
 * `pikku deploy apply --provider azure`, in order, then the publish you run
 * (@pikku/cli build-pipeline.ts and deploy-apply.ts, @pikku/deploy-azure adapter.ts, host-json.ts and infra-manifest.ts).
 */
export const STORY: StoryItem[] = [
  ANALYZE,
  GROUP,
  CODEGEN,
  BUNDLE,
  { name: 'Register in code', gist: 'The v4 programming model', title: 'Every trigger is registered in code', text: 'Each unit’s entry uses the Azure Functions v4 Node.js model: triggers are registered with app.http, app.storageQueue and app.timer in the code itself. There are no function.json files to keep in step.', main: true, more: AZ_DOCS },
  { name: 'Routes', gist: 'app.http, anonymous', title: 'HTTP routes keep their paths', text: 'Each route is an app.http registration with route parameters rewritten to Azure’s form. host.json sets an empty route prefix, so routes are served without an /api in front. Every route is anonymous at Azure’s level: Pikku checks auth, sessions and permissions itself, as it does everywhere else.', snippet: 'httpSingleRoute', more: { to: '/core/security', label: 'Read more about auth and permissions' } },
  { name: 'Queues', gist: 'Storage Queue triggers', title: 'Queues become Storage Queue triggers', text: 'Each queue worker is an app.storageQueue registration on the queue of the same name, using the AzureWebJobsStorage connection.', snippet: 'wireQueue', more: { to: '/wires/queue', label: 'Read more about queues' } },
  { name: 'Schedules', gist: 'Timer triggers', title: 'Cron schedules become timer triggers', text: 'Each scheduled task is an app.timer registration. Azure wants six cron fields, starting with seconds, so a five-field schedule gets a 0 in front.', snippet: 'wireScheduler', more: { to: '/wires/cron', label: 'Read more about cron' } },
  { name: 'Write the settings', gist: 'host.json, local.settings.json', title: 'The app settings are written for you', text: 'host.json sets the v4 extension bundle and Application Insights sampling. local.settings.json is for running it locally: it points storage at the local emulator and lists every secret and variable the app needs, each with an empty value for you to fill in.', more: AZ_DOCS },
  { name: 'You publish it', gist: 'Azure’s own tools', title: 'Then you publish it to your Function App', text: 'apply prints Build complete and where it wrote the files. Pikku does not create the Function App or upload anything. You publish the generated folder with Azure Functions Core Tools, and run it locally with them first if you like.', main: true, more: AZ_DOCS },
]

const GENERATED = 'in the generated code'

export const SETTINGS: StoryItem[] = [
  ...sharedSettings('azure'),
  { group: GENERATED, name: 'channels', title: 'WebSockets through Web PubSub', text: 'A WebSocket channel becomes a negotiate endpoint at ws/<unit> backed by Azure Web PubSub.', more: { to: '/wires/websocket', label: 'Read more about channels' } },
  { group: GENERATED, name: 'gateways', title: 'MCP, agents and workflows', text: 'Their units call the function units over HTTP, on an internal __pikku/<unit> route each function unit registers.' },
  { group: GENERATED, name: 'infra.json', title: 'What it expects to exist', text: 'Lists the storage queues, timers, blob container and Web PubSub hubs the app needs. Nothing in it is created for you.' },
  { group: GENERATED, name: 'App Settings', title: 'Secrets in Azure', text: 'In Azure, secrets and variables are the Function App’s settings. Set the same names local.settings.json lists.' },
]

export const LIMITS: Limit[] = [
  { text: 'The Azure provider is in beta.', to: '/docs/deploy#azure-functions' },
  { text: 'Pikku does not create the Function App, its storage account or Web PubSub, and does not publish. It writes the code and the settings files.' },
  { text: 'Azure gets the API only. A frontend has to set deploy: false or deploy somewhere else, or the deploy is refused.', to: '/core/apps' },
  { text: 'No route uses an Azure function key. Auth is Pikku’s, inside the function.' },
  { text: 'The generated handlers log JSON to the console. OTLP traces are exported by pikku serve and standalone builds, not by Azure units.' },
]

import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against the published @pikku/core 0.12.166 (dist/wirings/trigger/webhook-source-runner, webhook-source.types;
   dist/services/webhook-service, queue-webhook-service, incoming-webhook-service; dist/wirings/webhook/
   define-outgoing-webhook), @pikku/kysely 0.13.48 (KyselyWebhookService, KyselyIncomingWebhookService), @pikku/cli
   0.12.221 (cli.wiring webhooks commands, dev-webhook-registrations, serialize-webhook) and @pikku/addon-stripe 0.3.1
   (stripe.webhook-source, functions/webhooks/source.function). The shop's code is wirings/shop.payments.ts,
   wirings/shop.webhooks.ts, functions/orders/apply-stripe-event.function.ts and lib/examples/platform.example.ts. */

const TRIGGERS = { to: '/wires/trigger', label: 'Read more about triggers' }

/** One paid order: Stripe's event in, the shop's order.paid out. */
export const STORY: DeckItem[] = [
  { name: 'The source', title: 'The Stripe addon brings the route', text: 'Wiring @pikku/addon-stripe brings its webhook source: POST /webhooks/stripe, with a receive step that checks the stripe-signature header against the raw request bytes. When Stripe posts payment_intent.succeeded, a request whose signature fails is refused with a 401 before any event is read out of it.', snippet: 'shopStripeWiring', main: true, more: { to: '/extend/connectors', label: 'Read more about connectors' } },
  { name: 'Listen', title: 'A trigger per event the shop cares about', text: 'Each trigger is named after the source and Stripe’s event type. An event no trigger listens for is answered and dropped, so Stripe does not keep sending it.', snippet: 'shopStripeTriggers', focus: ["'stripe:payment_intent.succeeded'"], more: TRIGGERS },
  { name: 'Register', title: 'pikku webhooks sets it up at Stripe', text: 'setup runs each source’s own check, and creates or updates the endpoint for this deployment’s URL where the check is not ok. Stripe’s setup also stores the endpoint’s signing secret as a credential, so nobody copies it from the dashboard. status only checks; teardown removes it.', snippet: 'cmd-webhooks' },
  { name: 'Queued', title: 'Stripe is answered once the event is safe', text: 'The event goes on the pikku-incoming-webhooks queue and Stripe gets its answer. The job id is built from Stripe’s event id, so on a queue that honours job ids a redelivery is dropped.', snippet: 'api-incoming-webhooks', focus: ['accept({'] },
  { name: 'The trigger', title: 'The order is marked paid, from the queue', text: 'A worker runs applyStripeEvent with the event. If it throws, the queue tries again, three more times by default with growing gaps, and Stripe never sees the failure.', snippet: 'stripeApply', focus: ["'payment_intent.succeeded'", ".updateTable('order')"] },
  { name: 'Declare', title: 'Name what the shop sends', text: 'defineOutgoingWebhook names an event and the schema of its data. It sends nothing and registers no URL; pikku all collects it into a typed list of the shop’s events.', snippet: 'wh-define' },
  { name: 'Send', title: 'order.paid goes to the warehouse', text: 'A function hands webhookService the URL, the event and its data, and gets a job id back at once. With the generated typedWebhookService, data that does not match the order.paid schema fails to compile, and so does a payload with a secret value anywhere in it.', snippet: 'wh-send', focus: ['typedWebhookService(', "event: 'order.paid'", 'data: {'] },
  { name: 'Signed', title: 'Signed before it is queued', text: 'The JSON body is signed with HMAC-SHA256 using the secret named in config, and the signature rides in X-Pikku-Signature as sha256= and the hex digest. The event name goes in X-Pikku-Event. If the secret resolves to nothing, the webhook goes unsigned and an error is logged.', snippet: 'wh-config', focus: ['secret:', 'signatureHeader:'] },
  { name: 'Delivered', title: 'The queue keeps trying', text: 'A worker posts it, with a 30 second limit. Anything but a 2xx answer counts as a failure and the queue tries again: three more times by default, with exponential backoff, or a fixed gap you set.', snippet: 'wh-config', focus: ['retries:', 'retryDelay:'] },
  { name: 'Only there', title: 'Only to hosts you allow', text: 'With allowedHosts set, nothing else can be posted to. Private and internal addresses are refused either way, unless you list them in privateHosts, so a URL pointed at your own network goes nowhere.', snippet: 'wh-config', focus: ['allowedHosts:', 'privateHosts:'] },
  { name: 'History', title: 'Each delivery and each attempt, if you keep them', text: 'The plain queue service keeps no history. A store-backed one, such as KyselyWebhookService in @pikku/kysely, records each send and every attempt with its status code, and lists them back.', snippet: 'wh-history', focus: ['listDeliveries('] },
]

const IN = 'in'
const CMD = 'cmd'
const SEND = 'send'
const CONFIG = 'config'

/** wireTriggerWebhookSource, the pikku webhooks commands, send's input and config.webhook. */
const SETTINGS: DeckItem[] = [
  { group: IN, name: 'route · method', title: 'Where a provider posts', text: 'Defaults to /webhooks/ and the source’s name. A list of methods covers providers that check the URL with a GET and deliver with a POST. A HEAD request is answered with a 200.', snippet: 'ft-trigger-webhook', focus: ['route:', 'method:'], more: TRIGGERS },
  { group: IN, name: 'verify', title: 'Your own provider’s signature', text: 'For a source you write: an HMAC of the raw body, a shared token in a header, a public-key signature, or your own check. A request with a body that fails it, or arrives with no secret set, is a 401.', snippet: 'ft-trigger-webhook', focus: ['verify:', 'hmac'] },
  { group: IN, name: 'events', title: 'A schema per event', text: 'Each event’s data is checked before it is queued. One that fails is logged and dropped.', snippet: 'ft-trigger-webhook', focus: ['events:', "'stock.low'"] },
  { group: IN, name: 'incomingWebhookService', title: 'What queues received events', text: 'Provided for you. A store-backed one, such as KyselyIncomingWebhookService, also records a receipt per event and drops an event id it has already seen.', snippet: 'api-incoming-webhooks', focus: ['accept({', 'listReceipts('] },
  { group: CMD, name: 'status · setup · teardown', title: 'At the provider', text: 'Each prints one JSON line per source. --url is where this deployment serves its routes and --labelPrefix tells this app and stage apart at the provider.', snippet: 'cmd-webhooks' },
  { group: CMD, name: 'PIKKU_DEV_WEBHOOK_URL', title: 'While you build', text: 'Set it to a public URL that reaches your machine and pikku dev registers every source once it has started. What it registered, signing secrets included, goes in .webhook-registrations.gen.json, which it refuses to write while git tracks it.', snippet: 'cmd-webhooks-dev' },
  { group: SEND, name: 'url · event · data', title: 'Where, what, and the body', text: 'data is sent as JSON. event goes in the X-Pikku-Event header.', snippet: 'api-send-webhook', focus: ['url:', 'event?:', 'data:'] },
  { group: SEND, name: 'headers', title: 'Extra headers', text: 'Added to the request beside the event and signature headers.', snippet: 'wh-send-options', focus: ['headers:'] },
  { group: SEND, name: 'retries · retryDelay', title: 'For this delivery only', text: 'Override the config. A delay such as 1m or 30000 means a fixed gap; leave it out for exponential backoff.', snippet: 'wh-send-options', focus: ['retries:', 'retryDelay:'] },
  { group: SEND, name: 'secret', title: 'A key for this send', text: 'A raw HMAC key rather than a secret’s name, used in place of the configured one.', snippet: 'api-send-webhook', focus: ['secret?:'] },
  { group: CONFIG, name: 'secret · signatureHeader', title: 'How every send is signed', text: 'secret names a secret that the secret service resolves. The header defaults to X-Pikku-Signature.', snippet: 'wh-config', focus: ['secret:', 'signatureHeader:'] },
  { group: CONFIG, name: 'retries · retryDelay', title: 'How hard to try', text: 'Three retries and exponential backoff when you set neither.', snippet: 'wh-config', focus: ['retries:', 'retryDelay:'] },
  { group: CONFIG, name: 'allowedHosts · privateHosts', title: 'Where it may go', text: 'Host patterns such as hooks.example.com, *.example.com or host:port. Left out, any public host is allowed; private hosts need privateHosts.', snippet: 'wh-config', focus: ['allowedHosts:', 'privateHosts:'] },
]

export const SETTING_GROUPS = inGroups(SETTINGS, [
  [IN, 'Taking them in'],
  [CMD, 'Registering'],
  [SEND, 'What send takes'],
  [CONFIG, 'config.webhook'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'The delivery worker is generated, not automatic. Set scaffold.webhook in pikku.config.json and pikku all writes a queue worker for pikku-outgoing-webhooks. Without it nothing consumes the queue, and deliveries pile up.' },
  { text: 'The default service keeps no history. Its reads answer empty and only recording an attempt throws, so a store-backed one such as KyselyWebhookService is what puts deliveries on the console’s webhooks page.' },
  { text: 'If the secret that signs a send resolves to nothing, the webhook goes out unsigned and an error is logged.' },
]

import type { DeckItem } from '@/components/Story/Deck'
import type { FlowStage } from '@/components/Story/Figure'

/* Checked against pikku origin/main: packages/core/src/wirings/addon/{wire-addon,wire-remote-addon,addon-runner}.ts,
   packages/core/src/services/{scoped-secret-service,scoped-content-service,scoped-credential-service}.ts,
   packages/cli/src/cli.wiring.ts (addons search/add, new addon), packages/cli/src/functions/wirings/rpc/serialize-typed-rpc-map.ts
   (addon RPC maps merged into the typed client), packages/cli/src/functions/wirings/functions/serialize-addon-types.ts
   (pikkuAddonServices). The shop's own wiring is .template-online-shop/packages/functions/src/wirings/shop.payments.ts.
   Re-checked against the published @pikku/core 0.12.166 and @pikku/cli 0.12.221. */

const CONSUMING = { to: '/docs/addon/consuming', label: 'Read more about using addons' }
const CREATING = { to: '/docs/addon/creating', label: 'Read more about making one' }

export const FLOW: FlowStage[] = [
  { title: 'pikku addons add', lines: ['stripe'], mono: true },
  { title: 'wireAddon', lines: ["name: 'stripe'"], mono: true, via: 'writes' },
  { title: 'Its functions, namespaced', lines: ['stripe:paymentIntentCreate'], mono: true, via: 'gives you' },
  { title: 'chargeCard', main: true, via: 'called by' },
]

/** Stripe joining the shop, from finding the addon to the shop reacting to its events. */
export const STORY: DeckItem[] = [
  { name: 'Find one', title: 'Look before you write a client', text: 'pikku addons search looks through the addon registry by vendor or by what you want to do, and says whether your project already has one. With --openapi it also searches APIs that publish an OpenAPI spec.', snippet: 'cmd-addons-search', more: { to: '/addons', label: 'Browse the addons' } },
  { name: 'Add it', title: 'One command adds it', text: 'pikku addons add sendgrid installs @pikku/addon-sendgrid, writes a wiring that needs a session and exposes nothing, and prints what you have to fill in. Point it at an OpenAPI spec instead and it generates an addon into packages/, wires it and builds it.', snippet: 'cmd-addons-add', more: { to: '/openapis', label: 'Browse the OpenAPI catalogue' } },
  { name: 'Wire it', title: 'Its name becomes its namespace', text: 'wireAddon gives the instance a name. Every function the addon exports is then reachable as stripe:<function>. One package can be wired twice under two names, each with its own settings.', snippet: 'ea-addon-namespace', focus: ["name: 'stripe'"], more: CONSUMING },
  { name: 'Gate it', title: 'You decide who may use it', text: 'The shop requires the payments:charge scope for anything in the Stripe addon. Scopes on the wiring are required on top of each function’s own. A wiring can only tighten what the addon declared.', snippet: 'shopStripeWiring', focus: ['scopes:'], more: { to: '/docs/core-features/permission-guards', label: 'Read more about scopes and roles' } },
  { name: 'Call it', title: 'Checkout calls Stripe like any function', text: 'chargeCard asks for stripe:paymentIntentCreate through rpc.invoke. The addon’s own function types are merged into your typed client, so the input and the result are checked like your own.', snippet: 'shopSecretUsage', focus: [["rpc.invoke('stripe:paymentIntentCreate'", '});']], main: true },
  { name: 'Hear from it', title: 'Its events reach your functions', text: 'The shop subscribes to the addon’s events, such as stripe:payment_intent.succeeded, with ordinary triggers, and maps each one to an order in its own function.', snippet: 'shopStripeTriggers', focus: ['stripe:payment_intent.succeeded'], more: { to: '/wires/trigger', label: 'Read more about triggers' } },
]

const CALL = 'who may call it'
const WIRE = 'wiring one in'
const GRANT = 'what it may read'
const FAR = 'running it elsewhere'
const MAKE = 'making your own'

const SETTINGS: DeckItem[] = [
  { group: CALL, name: 'scopes · auth', title: 'Who may call it', text: 'Scopes required on every function in the addon, and whether all of them need a session.', snippet: 'pa-addon-auth-scopes', focus: ['auth: true', 'scopes:'] },
  { group: CALL, name: 'expose', title: 'Which functions your apps may call', text: 'true or a list, and only from what the addon marked expose: true. Unset or false means none.', snippet: 'rt-addon-expose', focus: ['expose:'] },
  { group: GRANT, name: 'by default', title: 'Only the secrets it declared', text: 'Wire it with nothing extra and the addon’s secret store answers for the secrets the addon declared, and refuses the rest. Credentials are narrowed the same way.', snippet: 'shopStripeWiring', focus: ['package:'], more: { to: '/core/secrets', label: 'Read more about secrets' } },
  { group: GRANT, name: 'secretOverrides', title: 'Use your names for its secrets', text: 'Maps the secretId the addon reads to a secretId your app declares. credentialOverrides does the same for credentials.', snippet: 'pa-addon-overrides', focus: ['secretOverrides:'], more: { to: '/docs/addon/secrets', label: 'Read more about secret overrides' } },
  { group: GRANT, name: 'secretGrants · credentialGrants', title: 'Let it read a little more', text: 'A grant lets this instance read extra secrets or credentials.', snippet: 'pa-addon-grants', focus: ['secretGrants:', 'credentialGrants:'] },
  { group: GRANT, name: 'globalSecrets · globalCredentials', title: 'Hand over the whole store', text: 'The value is the reason, and it is recorded in the deploy manifest. Use it for an admin addon that needs everything.', snippet: 'pa-addon-globals', focus: ['globalSecrets:', 'globalCredentials:'] },
  { group: GRANT, name: 'variableOverrides', title: 'Variables are not narrowed', text: 'Unlike secrets, an addon can read any of your variables, including secrets you keep in environment variables. variableOverrides only points a name the addon reads at a different one of yours.', snippet: 'sec-addon-variables', focus: ['variableOverrides:'] },
  { group: GRANT, name: 'contentBucket · contentGrants', title: 'Where its files go', text: 'Its own folder in your content store, named after the instance by default, and any other paths it may read or write.', snippet: 'pa-addon-content', focus: ['contentBucket:', 'contentGrants:'] },
  { group: WIRE, name: 'name · package', title: 'Which addon, under what name', text: 'The namespace its functions are called by, and the npm package it ships in, spelled as published.', snippet: 'ea-addon-package-name', focus: ['wireAddon('], more: CONSUMING },
  { group: WIRE, name: 'mcp · mcpEndpoint', title: 'Offer it to AI clients', text: 'true offers what the addon declared as tools; a list names the functions to offer, declared or not. mcpEndpoint gives them a server of their own instead of your shared one.', snippet: 'pa-addon-mcp', focus: ['mcp:', 'mcpEndpoint:'] },
  { group: WIRE, name: 'tags', title: 'Tag everything in it', text: 'Added to every function in the addon, so tag-based middleware and permissions apply, and so a deploy can filter it.', snippet: 'pa-addon-tags', focus: ['tags:'] },
  { group: FAR, name: 'wireRemoteAddon', title: 'Call one running on another server', text: 'The same namespaced calls, sent to the addon’s own deployment and authenticated with a secret or credential you name. Only the addon’s remote contract is reachable that way.', snippet: 'pa-addon-remote', focus: ['wireRemoteAddon({', 'serverUrl:', 'auth:'], more: CONSUMING },
  { group: MAKE, name: 'pikku new addon', title: 'Scaffold a package', text: 'Writes and builds a new addon package, with a services factory made with pikkuAddonServices: it gets your host’s services, with typed secrets and variables, and returns the addon’s own.', snippet: 'cmd-addon-new', more: CREATING },
  { group: MAKE, name: 'defineSecret', title: 'Say what it needs', text: 'The secrets an addon declares are the ones it can read without a grant, and the ones pikku addons add lists for whoever installs it.', snippet: 'pa-secret-hosts', focus: ['defineSecret({', 'secretId:'], more: CREATING },
]

const group = ([title, id]: string[]): DeckItem => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === id) })

/** Gating and reach: the part of the wiring the Security section of the nav links to (#security). */
export const SECURITY_GROUPS: DeckItem[] = [
  ['Who may call it', CALL],
  ['What it may read', GRANT],
].map(group)

export const SETTING_GROUPS: DeckItem[] = [
  ['Wiring one in', WIRE],
  ['Running it elsewhere', FAR],
  ['Making your own', MAKE],
].map(group)

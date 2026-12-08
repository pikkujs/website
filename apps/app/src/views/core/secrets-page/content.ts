import type { DeckItem } from '@/components/Story/Deck'
import type { FlowStage } from '@/components/Story/Figure'

/* Checked against pikku origin/main: packages/core/src/wirings/{secret,variable,credential}/*.types.ts,
   packages/core/src/services/{secret-service,local-secrets,typed-secret-service,typed-variables-service,local-variables,
   secretless,secret-host-binding,credential-wire-service}.ts, packages/core/src/classification/secret-value.ts,
   packages/core/src/wirings/secret/derive-oauth2-app-secrets.ts, packages/inspector-go/internal/finalize/secrets.go
   (undeclared and non-literal keys warn), packages/services/{aws-services,kysely,redis,mongodb} (secret stores). */

const SECRETS = { to: '/docs/core-features/secrets', label: 'Read more about secrets' }
const VARIABLES = { to: '/docs/core-features/variables', label: 'Read more about variables' }
const CREDENTIALS = { to: '/docs/wiring/credentials', label: 'Read more about credentials' }

export const FLOW: FlowStage[] = [
  { title: 'defineSecret', lines: ['STRIPE_SECRET_KEY'], mono: true },
  { title: 'The secret store', lines: ['your env while you build, a vault in production'], via: 'lives in' },
  { title: 'Your factory', lines: ['reveals it once, to build the client'], via: 'read by' },
  { title: 'Your function', main: true, via: 'gives' },
]

/** The shop's Stripe key, from the declaration to the client that uses it. */
export const STORY: DeckItem[] = [
  { name: 'Declare it', title: 'The shop says it needs a Stripe key', text: 'defineSecret gives the declaration a name, the secretId the value is stored and read under, and the shape of the value. It never holds the value itself, only a description for whoever has to set it.', snippet: 'secrets', focus: ['defineSecret({', 'secretId:', 'schema:'], more: SECRETS },
  { name: 'It is typed', title: 'Reading it is typed', text: 'pikku all collects every declaration, so reading STRIPE_SECRET_KEY returns the type its schema describes. Reading a secret nobody declared, or one whose key is not written out literally, gets a warning, because a deploy cannot ask for what it cannot see.', snippet: 'pa-secret-typed', focus: ["getSecret('STRIPE_SECRET_KEY')"] },
  { name: 'It lives in a store', title: 'The value lives in a secret store', text: 'The store is a service like any other. While you build, the local one reads your environment. In production you swap in AWS Secrets Manager, or keep secrets in your database, Redis or MongoDB. Your code reads them the same way.', snippet: 'pa-secret-store', focus: ['new LocalSecretService', 'new AWSSecrets', 'new KyselySecretService', 'new TypedSecretService'], more: { to: '/core/built-in-services', label: 'See the secret stores' } },
  { name: 'Read in a factory', title: 'A factory reads it and builds the client', text: 'The services factory asks for the secret, unwraps it with reveal() and hands it to the client that needs it. Your functions get the client, never the key.', snippet: 'co-secret-client', focus: ['getSecret(', 'reveal())'], main: true },
  { name: 'Wrapped until revealed', title: 'A secret won’t leak by accident', text: 'Until you call reveal(), a secret logs and serializes as [secret], and putting it in a string throws. The logger, audit log and email service refuse it at compile time.', snippet: 'pa-secret-wrapped', focus: ['JSON.stringify', 'reveal()'] },
  { name: 'Not in functions', title: 'Functions can’t reach the store', text: 'Inside a function or a permission, secrets is missing from the types and throws if touched. Secrets are read in the service factories, in an addon’s factory and in middleware, like this one.', snippet: 'pa-secret-middleware', focus: ['pikkuMiddleware(', '{ secrets }', 'getSecret<string>'] },
  { name: 'Read once', title: 'It is read once per process', text: 'The typed store caches each secret for the life of the process, so a key rotated in the vault is picked up after a restart. A value written through that same typed store is re-read straight away.', snippet: 'pa-secret-cache', focus: ['answered from the cache', 'setSecret('] },
]

const SEC = 'defineSecret'
const VAR = 'defineVariable'
const CRED = 'defineCredential'

const SETTINGS: DeckItem[] = [
  { group: SEC, name: 'name · secretId', title: 'What it is called, and where it lives', text: 'secretId is the key your code reads and the store keeps the value under. name identifies the declaration itself.', snippet: 'secrets', focus: ['name:', 'secretId:'], more: SECRETS },
  { group: SEC, name: 'schema', title: 'The shape of the value', text: 'Types what getSecret returns. Two declarations of one secretId must use the same schema.', snippet: 'secrets', focus: ['StripeKeySchema'] },
  { group: SEC, name: 'optional', title: 'Fine without it', text: 'A missing optional secret reads as undefined instead of throwing.', snippet: 'pa-secret-optional', focus: ['optional: true'] },
  { group: SEC, name: 'allowedHosts', title: 'Where it may be sent', text: 'Hosts the secret may go to, such as api.stripe.com. The graph addon’s HTTP request refuses any other host.', snippet: 'pa-secret-hosts', focus: ['allowedHosts:'] },
  { group: SEC, name: 'requireAllowedHosts', title: 'Insist on a host list, and check it yourself', text: 'config.secrets.requireAllowedHosts refuses a secret that lists no hosts. Your own code can run the same check before it sends one.', snippet: 'pa-secret-host-check', focus: ['requireAllowedHosts: true', 'assertSecretAllowedForHost('] },
  { group: SEC, name: 'displayName · description · docsUrl', title: 'For the person setting it', text: 'Shown wherever someone is asked to fill the value in.', snippet: 'pa-secret-optional', focus: ['displayName:', 'description:', 'docsUrl:'] },
  { group: VAR, name: 'defineVariable', title: 'Settings that aren’t secret', text: 'A database URL, a stock threshold: read from the environment by variableId and typed by its schema. Unlike secrets, functions may read variables directly.', snippet: 'variables', focus: ['defineVariable({', 'variableId:', 'schema:'], more: VARIABLES },
  { group: VAR, name: 'variables.get', title: 'Read one, typed', text: 'Returns the typed value. Values that parse as JSON come back parsed, and a default in the schema answers when the variable is not set.', snippet: 'co-variables-typed', focus: ['variables.get('], more: VARIABLES },
  { group: CRED, name: 'type', title: 'One for the app, or one per user', text: 'singleton is one value for the whole deployment; wire is one per user, stored against their account. A singleton is never read from a user’s own store, so a user cannot override it.', snippet: 'pa-credential-types', focus: ["type: 'singleton'", "type: 'wire'"], more: CREDENTIALS },
  { group: CRED, name: 'oauth2', title: 'Connect with OAuth', text: 'The provider’s URLs and scopes, where the tokens are kept, and which secret holds your OAuth app’s client id and secret. That app secret is declared for you, as optional, if you do not declare it yourself.', snippet: 'wa-cred-oauth2', focus: [['oauth2: {', '},']], more: CREDENTIALS },
  { group: CRED, name: 'getCredential', title: 'Use it in a function', text: 'A function reads a credential from its wire. For a per-user one, that is the signed-in user’s own value.', snippet: 'co-credential-read', focus: ['wire.getCredential'], more: CREDENTIALS },
]

export const SETTING_GROUPS: DeckItem[] = [
  ['Secrets: keys only your server holds', SEC],
  ['Variables: plain settings', VAR],
  ['Credentials: what gets connected', CRED],
].map(([title, group]) => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === group) }))

import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'

/* Checked against pikku origin/main: packages/core/src/wirings/{secret,variable,credential}/*.types.ts,
   packages/core/src/services/{secret-service,local-secrets,typed-secret-service,typed-variables-service,local-variables,
   secretless,secret-host-binding,credential-wire-service}.ts, packages/core/src/classification/secret-value.ts,
   packages/core/src/wirings/secret/derive-oauth2-app-secrets.ts, packages/inspector-go/internal/finalize/secrets.go
   (undeclared and non-literal keys warn), packages/services/{aws-services,kysely,redis,mongodb} (secret stores). */

const VARIABLES = { to: '/api#app/variables', label: 'Variables in the API reference' }

/** The shop's Stripe key, from the declaration to the client that uses it. */
export const STORY: DeckItem[] = [
  { name: 'Declare it', title: 'The shop says it needs a Stripe key', text: 'defineSecret gives the declaration a name, the secretId the value is stored and read under, and the shape of the value. It never holds the value itself, only a description for whoever has to set it.', snippet: 'secrets', focus: ['defineSecret({', 'secretId:', 'schema:'] },
  { name: 'It is typed', title: 'Reading it is typed', text: 'pikku all collects every declaration, so reading STRIPE_SECRET_KEY returns the type its schema describes. Reading a secret nobody declared, or one whose key is not written out literally, gets a warning, because a deploy cannot ask for what it cannot see.', snippet: 'pa-secret-typed', focus: ["getSecret('STRIPE_SECRET_KEY')"] },
  { name: 'It lives in a store', title: 'The value lives in a secret store', text: 'The store is a service like any other. While you build, the local one reads your environment. In production the host’s platform services module swaps in AWS Secrets Manager, or keep secrets in your database, Redis or MongoDB. Your code reads them the same way.', snippet: 'pa-secret-store', focus: ['new LocalSecretService', 'new AWSSecrets', 'new KyselySecretService', 'new TypedSecretService'], more: { to: '/core/built-in-services', label: 'See the secret stores' } },
  { name: 'Read in a factory', title: 'A factory reads it and builds the client', text: 'The services factory asks for the secret, unwraps it with reveal() and hands it to the client that needs it. Your functions get the client, never the key.', snippet: 'co-secret-client', focus: ['getSecret(', 'reveal())'], main: true },
  { name: 'Wrapped until revealed', title: 'A secret won’t leak by accident', text: 'Until you call reveal(), a secret logs and serializes as [secret], and putting it in a string throws. The logger, audit log and email service refuse it at compile time.', snippet: 'pa-secret-wrapped', focus: ['JSON.stringify', 'reveal()'] },
  { name: 'Not in functions', title: 'Functions can’t reach the store', text: 'Inside a function or a permission, secrets is missing from the types and throws if touched. Secrets are read in the service factories, in an addon’s factory and in middleware, like this one.', snippet: 'pa-secret-middleware', focus: ['pikkuMiddleware(', '{ secrets }', 'getSecret<string>'] },
  { name: 'Read once', title: 'It is read once per process', text: 'The typed store caches each secret for the life of the process, so a key rotated in the vault is picked up after a restart. A value written through that same typed store is re-read straight away.', snippet: 'pa-secret-cache', focus: ['answered from the cache', 'setSecret('] },
]

const SEC = 'defineSecret'
const VAR = 'defineVariable'
const CRED = 'defineCredential'

const SETTINGS: DeckItem[] = [
  { group: SEC, name: 'name · secretId', title: 'What it is called, and where it lives', text: 'secretId is the key your code reads and the store keeps the value under. name identifies the declaration itself.', snippet: 'secrets', focus: ['name:', 'secretId:'] },
  { group: SEC, name: 'schema', title: 'The shape of the value', text: 'Types what getSecret returns. Two declarations of one secretId must use the same schema.', snippet: 'secrets', focus: ['StripeKeySchema'] },
  { group: SEC, name: 'optional', title: 'Fine without it', text: 'A missing optional secret reads as undefined instead of throwing.', snippet: 'pa-secret-optional', focus: ['optional: true'] },
  { group: SEC, name: 'allowedHosts', title: 'Where it may be sent', text: 'Hosts the secret may go to, such as api.stripe.com. The graph addon’s HTTP request refuses any other host.', snippet: 'pa-secret-hosts', focus: ['allowedHosts:'] },
  { group: SEC, name: 'requireAllowedHosts', title: 'Insist on a host list, and check it yourself', text: 'config.secrets.requireAllowedHosts refuses a secret that lists no hosts. Your own code can run the same check before it sends one.', snippet: 'pa-secret-host-check', focus: ['requireAllowedHosts: true', 'assertSecretAllowedForHost('] },
  { group: SEC, name: 'displayName · description · docsUrl', title: 'For the person setting it', text: 'Shown wherever someone is asked to fill the value in.', snippet: 'pa-secret-optional', focus: ['displayName:', 'description:', 'docsUrl:'] },
  { group: VAR, name: 'defineVariable', title: 'Settings that aren’t secret', text: 'A database URL, a stock threshold: read from the environment by variableId and typed by its schema. Unlike secrets, functions may read variables directly.', snippet: 'variables', focus: ['defineVariable({', 'variableId:', 'schema:'], more: VARIABLES },
  { group: VAR, name: 'variables.get', title: 'Read one, typed', text: 'Returns the typed value. Values that parse as JSON come back parsed, and a default in the schema answers when the variable is not set.', snippet: 'co-variables-typed', focus: ['variables.get('], more: VARIABLES },
  { group: CRED, name: 'type', title: 'One for the app, or one per user', text: 'singleton is one value for the whole deployment; wire is one per user, stored against their account. A singleton is never read from a user’s own store, so a user cannot override it.', snippet: 'pa-credential-types', focus: ["type: 'singleton'", "type: 'wire'"] },
  { group: CRED, name: 'oauth2', title: 'Connect with OAuth', text: 'The provider’s URLs and scopes, where the tokens are kept, and which secret holds your OAuth app’s client id and secret. That app secret is declared for you, as optional, if you do not declare it yourself.', snippet: 'wa-cred-oauth2', focus: [['oauth2: {', '},']] },
  { group: CRED, name: 'who runs the flow', title: 'You never write the token exchange', text: 'pikku all turns each oauth2 declaration into the generated CREDENTIAL_OAUTH2_CONFIGS. Add pikkuCredentialOAuth to your Better Auth plugins, with credentialOAuthProviders over those configs, and @pikku/better-auth makes one provider per credential, named after it. Linking an account is what makes getCredential(name) resolve. A wire credential belongs to the signed-in user, and a singleton to a reserved platform user.' },
  { group: CRED, name: 'token storage', title: 'Where the token ends up', text: 'BetterAuthCredentialService reads it from Better Auth’s account table, which refreshes it when it is read rather than serving a stale one. Credentials with no oauth2 block fall through to whichever CredentialService you gave it as the fallback. The token has accessToken, refreshToken, expiresAt as a Unix time, tokenType and scope, and OAuth2Token and OAuth2AppCredential are in @pikku/core/oauth2.' },
  { group: CRED, name: 'getCredential', title: 'Use it in a function', text: 'A function reads a credential from its wire. For a per-user one, that is the signed-in user’s own value.', snippet: 'co-credential-read', focus: ['wire.getCredential'] },
]

export const SETTING_GROUPS: DeckItem[] = [
  ['Secrets: keys only your server holds', SEC],
  ['Variables: plain settings', VAR],
  ['Credentials: what gets connected', CRED],
].map(([title, group]) => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === group) }))

export const GOTCHAS: Gotcha[] = [
  { text: 'A schema types a secret or variable, but the value is not checked against it when it is read. A wrong value shows up where it is used.' },
  { text: 'allowedHosts is only enforced where the code that sends the secret checks it, such as the graph addon’s HTTP request. A plain fetch of your own is not watched, so run assertSecretAllowedForHost yourself.' },
  { text: 'The local secret and credential stores are for development. The local credential store is in memory and loses everything on restart.' },
  { text: 'A credential whose OAuth app secret is not set yet is skipped with a warning, so one unset provider does not stop sign-in for everything else. A secret that is set but has no clientId is a real mistake and throws.' },
  { text: 'AWSSecrets is read-only. It reads from Secrets Manager, and setSecret and deleteSecret throw, so manage secrets in the AWS console or CLI. A secret with no string value throws too.', to: '/core/built-in-services' },
]

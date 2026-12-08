import type { DeckItem } from '@/components/Story/Deck'
import type { FlowStage } from '@/components/Story/Figure'

/* Checked against the published @pikku/better-auth 0.12.67 (define-auth, auth-handler, auth-session,
   auth-session-stateless, stateless-cookie-default, resolve-session), @pikku/core 0.12.166 and @pikku/cli 0.12.221
   (functions/wirings/auth/serialize-auth-gen, commands/dev: the dev secret). */

const DOCS = { to: '/docs/middleware/better-auth', label: 'Read more about Better Auth' }

export const FLOW: FlowStage[] = [
  { title: 'pikkuBetterAuth', lines: ['one exported const'], mono: true },
  { title: 'The CLI writes', lines: ['/api/auth routes, session middleware, the secret'], via: 'read by' },
  { title: 'A signed-in request', lines: ['its cookie becomes a session'], via: 'serves' },
  { title: 'Your function', main: true, via: 'gives' },
]

/** Setting Better Auth up in the shop, from installing it to a function that knows who is calling. */
export const STORY: DeckItem[] = [
  { name: 'Install', title: 'Add the two packages', text: 'Better Auth does the signing in. @pikku/better-auth connects it to your functions.', snippet: 'cmd-auth-install' },
  { name: 'Declare it', title: 'Export one auth instance', text: 'pikkuBetterAuth takes a factory that receives your services and returns a Better Auth instance. The shop gives it its own database and turns on email and password. There can be one per project.', snippet: 'betterAuthConfig', focus: ['export const auth = pikkuBetterAuth(', "getSecret('BETTER_AUTH_SECRET')", 'secret: BETTER_AUTH_SECRET', 'database: { db: kysely', ['emailAndPassword: {', 'enabled: true']], more: DOCS },
  { name: 'Make the tables', title: 'Users and sessions need somewhere to live', text: 'db generate writes the SQL migration for Better Auth’s tables beside the rest of yours, and db migrate applies it.', snippet: 'cmd-auth-tables' },
  { name: 'Generate', title: 'The CLI writes the wiring', text: 'From that one export you get the GET and POST routes under /api/auth, the middleware that turns a signed-in request into a session, and the declaration of BETTER_AUTH_SECRET. You write none of it.', snippet: 'cmd-sdk' },
  { name: 'Start', title: 'Run it', text: 'Under pikku dev a missing BETTER_AUTH_SECRET is generated into .env for you. Anywhere else, set it in your secret store like any other secret.', snippet: 'cmd-dev', more: { to: '/core/secrets', label: 'Read more about secrets' } },
  { name: 'Sign in', title: 'The browser uses Better Auth’s client', text: 'The shop’s app points Better Auth’s own client at the API and signs in with an email and password. Better Auth sets the cookie.', snippet: 'authClientSignIn', focus: ['createAuthClient({', 'signIn.email'] },
  { name: 'Who is calling', title: 'Your function reads the session', text: 'That is the end of the setup. A function that needs a session now gets one, with the user’s id on it, and a call with none gets a 401.', snippet: 'sessionFunction', focus: ['auth: true', 'session!.userId'], main: true, more: { to: '/core/security', label: 'Next, decide what they may do' } },
]

const READ = 'reading the session'
const WHO = 'more ways to sign in'
const OWN = 'without it'

const SETTINGS: DeckItem[] = [
  { group: READ, name: 'cookieCache', title: 'Read the signed cookie', text: 'With cookieCache on, as in the shop, the generated middleware checks the signed cookie and never starts Better Auth to do it. A ban or revoked session goes unnoticed until the cookie expires, one day unless you set it.', snippet: 'betterAuthConfig', focus: ['cookieCache:'] },
  { group: READ, name: 'betterAuthSession', title: 'Or ask the database every time', text: 'Without cookieCache the generated middleware is betterAuthSession, which looks the session up on each request, so a revoked one stops working at once.', snippet: 'co-better-auth-session', focus: ['betterAuthSession({'] },
  { group: READ, name: 'mapSession', title: 'Put more on the session', text: 'By default a session holds the user id, and the active organisation if you use that plugin. Register the middleware yourself to add your own fields; yours runs before the generated one.', snippet: 'co-better-auth-session', focus: [['mapSession:', '}),']] },
  { group: WHO, name: 'socialProviders', title: 'GitHub, Google and the rest', text: 'Add a provider to the config. The CLI declares a secret for each one it knows, here GITHUB_OAUTH holding the client id and secret.', snippet: 'sec-social-provider', focus: ["getSecret('GITHUB_OAUTH')", 'socialProviders:'] },
  { group: WHO, name: 'apiKey', title: 'Let machines in with a key', text: 'betterAuthSession can verify an x-api-key header with Better Auth’s API key plugin. mapKey says who the key is, and any scopes it sets are all the key gets.', snippet: 'sec-api-keys', focus: [['apiKey: {', '}),']] },
  { group: WHO, name: 'plugins', title: 'Better Auth plugins work as they are', text: 'Anything Better Auth offers goes in the same list. The shop adds Pikku’s ban plugin, and the one its test users sign in with.', snippet: 'betterAuthConfig', focus: [['plugins: [', 'pikkuBan()']] },
  { group: OWN, name: 'your own middleware', title: 'Better Auth is not required', text: 'A function only needs something to set the session. Your own middleware can call setSession, or use the built-in bearer, API key and cookie ones. Then putting scopes on the session is your job too.', snippet: 'authMiddleware', focus: ['pikkuMiddleware(', 'setSession?.('], more: { to: '/core/security#properties', label: 'The built-in sign-in middleware' } },
]

export const SETTING_GROUPS: DeckItem[] = [
  ['Reading the session', READ],
  ['More ways to sign in', WHO],
  ['Or sign people in yourself', OWN],
].map(([title, group]) => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === group) }))

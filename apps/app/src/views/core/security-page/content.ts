import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'

const SCOPES = { to: '/core/scopes', label: 'Read more about scopes and roles' }
const MIDDLEWARE = { to: '/docs/core-features/middleware', label: 'Read more about middleware' }

/** What happens to a call, security-wise, in order (@pikku/core: http-runner executeRoute, then function-runner runPikkuFunc). */
export const PIPELINE: DeckItem[] = [
  { name: 'Rate limit', title: 'Too many calls are turned away', text: 'With a rate limit service set up and a limit registered, a POST to /orders/:orderId/cancel is counted before any middleware runs, as is any call over HTTP or MCP. Over the limit, the caller gets a 429. A route or function can set its own limit, or false to opt out.', snippet: 'addGlobalRateLimiter', focus: [['addGlobalRateLimiter(', '});']] },
  { name: 'Middleware', title: 'Middleware wraps the call', text: 'Global middleware runs first, then route-prefix and tag middleware, then the wiring’s own, then the function’s. Within that, a priority decides which is outermost. A middleware that never calls next stops the call there.', snippet: 'middlewareOrder', focus: ['addHTTPMiddleware(', 'middleware: [rateLimit('], more: MIDDLEWARE },
  { name: 'Sign-in', title: 'A credential becomes a session', text: 'Something has to set the session: Better Auth’s middleware, one of the built-in ones, or your own. Here a bearer token is tried before a cookie, and each steps aside if a session is already set. The built-in ones read HTTP requests only.', snippet: 'pa-sign-in', focus: ['authBearer({})', 'authCookie({'], more: { to: '/core/better-auth', label: 'Set up Better Auth' } },
  { name: 'Session', title: 'The caller is identified', text: 'The function receives the session middleware set. If there is none but the call carries a user id, as a queue job or workflow step can, the stored session is loaded. cancelOrder is a pikkuFunc, so a call with no session gets a 401 and goes no further.', snippet: 'cancelOrder', focus: ['pikkuFunc({', '{ session }'] },
  { name: 'Read-only', title: 'A read-only session can only read', text: 'A session set with readonly: true, such as support staff looking at a customer’s account, is refused with a 403 by any function not declared readonly. cancelOrder writes, so it refuses one.', snippet: 'pa-readonly-session', focus: ['readonly: true'] },
  { name: 'Scopes', title: 'The session must hold every scope', text: 'cancelOrder lists orders:cancel, so the session must hold it. Every listed scope is required, and holding a parent such as orders, or orders:*, covers orders:cancel. One missing scope is a 403. A scope declared live is read fresh on every call.', snippet: 'cancelOrder', focus: ['scopes:'], more: SCOPES },
  { name: 'Feature flag', title: 'Switched-off features stay off', text: 'A function that names a feature flag is refused with a 503 while the flag is off. This runs after scopes, so a caller without access gets a 403 before learning whether the feature exists. It controls availability, not who is allowed.', snippet: 'co-func-feature-flag', focus: ['featureFlag:'], more: { to: '/docs/core-features/feature-flags', label: 'Read more about feature flags' } },
  { name: 'Validation', title: 'The input is checked', text: 'Schema defaults are filled in and the input is validated against the function’s input schema, here a title that cannot be empty, so permission checks only ever see well-formed input.', snippet: 'co-func-zod', focus: [['input: z.object', '}),']] },
  { name: 'Permissions', title: 'This caller, on this data', text: 'Global permissions run first and every one must pass. Then the function’s own. cancelOrder has one, owner: isOrderOwner, which looks the order up and asks whether it belongs to the caller. Holding the scope is not enough on its own: both have to pass. Permissions see the session and the validated input, but not secrets.', snippet: 'shopIsOrderOwner', focus: ['pikkuPermission(', 'return order?.userId'] },
  { name: 'Your function', title: 'Now your code runs', text: 'Only now does cancelOrder run: it restores the stock, marks the order cancelled and queues an audit event with the caller’s user id from the session.', snippet: 'cancelOrder', focus: [[".updateTable('order')", '.execute();'], ["queueService.add('audit-event'", '});']], main: true },
  { name: 'On the way out', title: 'A changed session is written back', text: 'A function that calls setSession, such as a login, or clearSession writes to the session store if you have one. The cookie middleware sees the change and re-issues the cookie, or clears it on logout.', snippet: 'co-cookie-login', focus: ['await setSession'] },
]

const FN = 'on the function'
const WIRE = 'on the wiring'
const APP = 'app-wide'
const SIGNIN = 'signing in'
const CHECKS = 'writing checks'

/** The settings and helpers a developer uses for security. */
const PROPERTIES: DeckItem[] = [
  { group: FN, name: 'pikkuSessionlessFunc', title: 'Let anonymous callers in', text: 'A pikkuFunc always needs a session. A pikkuSessionlessFunc lets anonymous callers in, unless it or its wiring sets auth: true.', snippet: 'co-session-optional', focus: ['pikkuSessionlessFunc(', 'if (session)', 'auth: false'] },
  { group: FN, name: 'auth', title: 'Require a signed-in user', text: 'On a sessionless function, auth: true asks for a session however it is called.', snippet: 'pa-sessionless-auth', focus: ['auth: true'] },
  { group: FN, name: 'permissions', title: 'Check this caller on this data', text: 'Named checks that run before your code, such as an owner check. Any one name passing admits the caller, and a list under one name must all pass.', snippet: 'co-permission-on-func', focus: [['permissions: {', '},']] },
  { group: FN, name: 'readonly', title: 'Promise it only reads', text: 'Lets read-only sessions call it. Every other function refuses them.', snippet: 'eb-exposed-public-on-purpose', focus: ['readonly: true'] },
  { group: FN, name: 'middleware', title: 'Wrap it everywhere', text: 'Wraps this function wherever it is called from.', snippet: 'functionMiddleware', focus: ['middleware:'], more: MIDDLEWARE },
  { group: WIRE, name: 'wiring auth', title: 'Open or close a route', text: 'HTTP routes require a session unless they set auth: false. A pikkuFunc behind an open route still asks for a session.', snippet: 'eb-public-and-private-routes', focus: ['auth: false'] },
  { group: WIRE, name: 'wiring middleware', title: 'Wrap one way in', text: 'Middleware on a wiring wraps only that route, channel or command.', snippet: 'wa-http-wire-middleware', focus: ['middleware:'], more: MIDDLEWARE },
  { group: APP, name: 'addGlobalMiddleware', title: 'Wrap every call', text: 'Runs first on every wiring, whatever the transport.', snippet: 'tagMiddleware', focus: ['addGlobalMiddleware('], more: MIDDLEWARE },
  { group: APP, name: 'addHTTPMiddleware', title: 'Wrap routes by pattern', text: 'Runs on every HTTP route matching a pattern such as /admin/*, or * for all.', snippet: 'wa-http-global-pattern-middleware', focus: ['addHTTPMiddleware('], more: MIDDLEWARE },
  { group: APP, name: 'addTagMiddleware', title: 'Wrap by tag', text: 'Runs on any wiring or function carrying the tag, here admin.', snippet: 'tagMiddleware', focus: ['addTagMiddleware('], more: MIDDLEWARE },
  { group: APP, name: 'addGlobalPermission', title: 'A check on every function', text: 'Runs before each function’s own permissions, and every global one must pass.', snippet: 'co-permission-global', focus: ['addGlobalPermission('] },
  { group: SIGNIN, name: 'authBearer', title: 'Bearer tokens', text: 'Reads the Authorization header. It decodes a JWT by default, or matches a fixed token or secret in constant time, or hands the token to your own verify function.', snippet: 'machineAuth', focus: ['authBearer({', "secretId: 'SHOP_API_TOKEN'"] },
  { group: SIGNIN, name: 'authAPIKey', title: 'API keys', text: 'Reads x-api-key, the apiKey query parameter, or both, and decodes it as a JWT.', snippet: 'machineAuth', focus: ['authAPIKey('] },
  { group: SIGNIN, name: 'authCookie', title: 'Cookies', text: 'Reads a JWT cookie, re-issues it when the session changes, and clears it on logout. It defaults to httpOnly, secure and sameSite lax; the template tightens it to strict.', snippet: 'machineAuth', focus: [['authCookie({', '});']] },
  { group: SIGNIN, name: 'setSession / clearSession', title: 'Sign in and out', text: 'Available to functions and middleware alike. Changes are written to the session store, if one is set.', snippet: 'co-session-wire-ops', focus: ['setSession?.(', 'clearSession?.()'] },
  { group: SIGNIN, name: 'sessionStore', title: 'Keep sessions server-side', text: 'Return one from your services factory. Sessions are stored by user id, so a queue job or workflow step that carries the id gets the session back.', snippet: 'pa-session-store', focus: ['new KyselySessionStore', 'return { sessionStore }'] },
  { group: SIGNIN, name: 'verify', title: 'Look the token up yourself', text: 'authBearer can take a verify function instead, for opaque or revocable tokens. It gets the raw token and your services, and returns the session, or null for a token it does not accept. Null, a non-object and a throw all answer 401, with no detail.' },
  { group: SIGNIN, name: 'JoseJWTService', title: 'Sign and check the tokens', text: 'From @pikku/jose. Give it a function that returns your signing keys, each an id and a value. New tokens are signed with the first key and carry its id, so tokens signed with an older key in the list still verify, which is how you rotate. Tokens are HS256.', snippet: 'pa-key-jwt', focus: ['new JoseJWTService', "id: 'v1'"] },
  { group: SIGNIN, name: 'UserSession', title: 'Type what a session holds', text: 'Extend CoreUserSession with the fields you keep on a session, such as the shop’s user id, role and locale. Every function, permission and middleware then sees that type.', snippet: 'shopUserSession' },
  { group: SIGNIN, name: 'cors / requireOrigin', title: 'Limit which sites may call', text: 'cors answers browser preflight requests, and belongs on *, since unmatched OPTIONS requests run it. requireOrigin refuses requests from other origins with a 403.', snippet: 'pa-cors', focus: ['cors({', 'requireOrigin({'] },
  { group: CHECKS, name: 'pikkuAuth', title: 'A check on the session only', text: 'Sees only the session, so an agent can use it to decide which tools to offer before any call.', snippet: 'shopIsAuthenticated', focus: ['pikkuAuth('] },
  { group: CHECKS, name: 'pikkuPermission', title: 'A check on the data', text: 'Sees services, validated input and the session. With no session it refuses, unless you set skipWithoutSession.', snippet: 'shopIsOrderOwner', focus: ['pikkuPermission('] },
  { group: CHECKS, name: 'pikkuPermissionFactory', title: 'One check, many settings', text: 'Builds a permission from options, such as one that requires a given role.', snippet: 'co-permission-factory', focus: ['pikkuPermissionFactory<', 'requireRole({ role:'] },
]

export const PROPERTY_GROUPS: DeckItem[] = [
  ['On the function', FN],
  ['On the wiring', WIRE],
  ['Across the app', APP],
  ['Signing in', SIGNIN],
  ['Writing checks', CHECKS],
].map(([title, group]) => ({ name: title, title, text: '', parts: PROPERTIES.filter((p) => p.group === group) }))

export const GOTCHAS: Gotcha[] = [
  { text: 'A permission that throws is not a refusal. The error it threw comes out as it is, a 500 for a plain Error, not a 403. Return false to say no, and throw only for a real failure.' },
  { text: 'Permission groups are tried in order until one passes, and the checks inside one list run at the same time. A check may not run at all, so do not depend on order or on another check’s side effects.' },
  { text: 'Permissions are given your singleton services only. Anything built per call is not there, because permissions run before it exists.' },
  { text: 'Permissions live on the function. Wiring a route, or tagging a function, cannot add one; addGlobalPermission is the one app-wide gate, and it can only narrow what a function already asks for.' },
  { text: 'Scopes need a session. Listing them on a function that lets anonymous callers in answers every anonymous call with a missing-scope error rather than gating anything.' },
  { text: 'authBearer does nothing when there is no Authorization header or a session is already set, which is why it stacks with the cookie middleware. A header that is not Bearer and a token is a 401.' },
  { text: 'The sign-in middleware reads HTTP requests only. A queue job or a workflow step gets its session back only when you set up a session store and the job carries the user id.' },
  { text: 'cors with origin * and credentials: true throws when the app starts, because browsers refuse that pair. Name the origins, or pass origin: true, when you need credentials.' },
]

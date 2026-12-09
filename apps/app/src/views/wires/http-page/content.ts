import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const SESSIONS = { to: '/docs/core-features/user-sessions', label: 'Read more about auth and sessions' }
const PERMISSIONS = { to: '/docs/core-features/permission-guards', label: 'Read more about permissions' }
const ERRORS = { to: '/docs/core-features/errors', label: 'Read more about errors' }
const MIDDLEWARE = { to: '/docs/core-features/middleware', label: 'Read more about middleware' }

/** A request, in the order @pikku/core handles it (http-runner fetchData, executeRoute, then function-runner). */
export const STORY: DeckItem[] = [
  { name: 'Host', gist: 'Your server hands it over', title: 'Your server hands Pikku the request', text: 'Fetch-style hosts such as Bun, Cloudflare and Next.js pass a web Request. Express, Fastify and uWebSockets pass their own request and response. A trace id is set for the request.', more: { to: '/deploy/existing-app', label: 'Add it to your server' }, snippet: 'ft-http-host', focus: ['fetch(request'] },
  { name: 'Route match', gist: 'Method and path pick one wiring', title: 'The route is found', text: 'The method and path pick one wiring: POST /orders/o_1/cancel lands on /orders/:orderId/cancel, which the shop wires to cancelOrder. Exact paths are checked before paths with :params. No match is a 404. An OPTIONS request with no route runs your * middleware and gets a 204.', snippet: 'shopCancelRoute' },
  { name: 'Rate limit', gist: '429 with Retry-After', title: 'Too many requests are turned away', text: 'Once you set a limit and add a rateLimitService, requests are counted per route, and per client address when you name the header that carries it. Over the limit, the caller gets a 429 with a Retry-After header. A route can set its own limit, or turn it off.', snippet: 'addGlobalRateLimiter' },
  { name: 'Headers', gist: 'Checked before anything else runs', title: 'Required headers are checked', text: 'If the route declares a headers schema, the request headers are validated against it first. A missing or malformed header is a 422.', snippet: 'ft-http-headers', focus: ['headers:'] },
  { name: 'Stream', gist: 'Only for sse: true', title: 'A streaming route opens its stream', text: 'On a GET route with sse: true, the response becomes text/event-stream. Your function gets a channel to send events on, and comment frames keep a quiet stream from timing out.', snippet: 'wa-sse-wiring' },
  { name: 'Middleware and auth', gist: 'Pattern, then route, then function', title: 'Middleware and auth run', text: 'Middleware added for * or a matching route pattern runs first, then the route’s own, then the function’s. A route needs a signed-in user unless it says auth: false, and then it can only point at a sessionless function. The cancel route says auth: true, so a request with no session stops here.', snippet: 'wa-http-global-pattern-middleware', more: SESSIONS },
  { name: 'Input', gist: 'Params, query and body become one', title: 'Path, query and body become one input', text: 'The body is read by its content type: JSON, text, a form or raw bytes. Path params, query and body are merged into one object, so the orderId from the path arrives as input.orderId. If two of them disagree on a key, the request is a 422. Strings from the path and query are converted to the types your schema expects.', snippet: 'wa-http-data-flow-get' },
  { name: 'Checks', gist: 'Validation and permissions', title: 'Then it is checked like any call', text: 'From here it is the same pipeline as every other way in. For cancelOrder, the orders:cancel scope is checked, the merged input is validated against its schema, and isOrderOwner runs with the validated orderId in hand.', more: PERMISSIONS, snippet: 'cancelOrder', focus: ['orders:cancel', 'isOrderOwner'] },
  { name: 'Your function', gist: 'With the request and response in reach', title: 'Your function runs', text: 'Most functions, cancelOrder included, never touch the request: they read their input as they would from a queue or an agent. A function that does need HTTP gets the request and response too, to read headers and cookies or set a status, a header or a cookie.', snippet: 'co-wire-http', main: true },
  { name: 'Response', gist: 'JSON by default', title: 'The result is sent back', text: 'An object is sent as JSON with a 200, unless your function set another status. A returned web Response is passed through with its status, headers and cookies. A route with returnsJSON: false sends the value as it is.', snippet: 'ft-http-response' },
  { name: 'Errors', gist: 'Thrown errors become status codes', title: 'Errors become status codes', text: 'A thrown error registered with a status becomes that status, with its name, message and an errorId. Anything unregistered is a 500, and in production a 500 hides its message. cancelOrder throws a plain Error for a missing order, so as written that is a 500; throw a registered class like this one to make it a 404. A stream that fails after it started ends with an error frame instead.', snippet: 'ft-http-order-error', more: ERRORS },
]

const ROUTE = 'the route'
const WHO = 'who gets in'
const BACK = 'what comes back'
const GROUP = 'groups of routes'
const APP = 'app-wide'
const HOST = 'on the host'

/** wireHTTP and its neighbours (wirings/http/http.types.ts, http-routes.ts, middleware/cors.ts, require-origin.ts). */
export const PROPERTIES: DeckItem[] = [
  { group: ROUTE, name: 'method', title: 'Pick the verb', text: 'get, post, put, patch, delete, head or options. A method and a route together address one wiring.', snippet: 'httpSingleRoute' },
  { group: ROUTE, name: 'route', title: 'Give it a path', text: 'The path it answers on. :name marks a parameter, and every parameter must be a key of the function’s input, or it fails to compile.', snippet: 'wa-http-route-params' },
  { group: ROUTE, name: 'func', title: 'Point it at a function', text: 'The function to run. On an open route it must be a sessionless function.', snippet: 'wa-http-wiring-config' },
  { group: ROUTE, name: 'query', title: 'Take some input from the query', text: 'For POST routes. Names the input keys that arrive in the query string rather than the body, and the OpenAPI document lists them there.', snippet: 'ft-http-query', focus: ['query:'] },
  { group: ROUTE, name: 'sse', title: 'Stream instead of answering once', text: 'GET only. The route always streams server-sent events. To also answer once, wire the same function on a second route.', snippet: 'wa-sse-dual-wiring' },
  { group: ROUTE, name: 'streamProtocol', title: 'Speak the client’s stream format', text: 'pikku by default, or agui for AG-UI clients. It decides how a failed stream reports its error.', snippet: 'wa-sse-stream-protocol' },
  { group: WHO, name: 'auth', title: 'Open or closed', text: 'Defaults to true: a route needs a session unless it says auth: false.', snippet: 'httpAuthRoute', more: SESSIONS },
  { group: WHO, name: 'middleware', title: 'Wrap this one route', text: 'Runs after app-wide and pattern middleware, and before the function’s own middleware and permissions.', snippet: 'wa-http-wire-middleware', more: MIDDLEWARE },
  { group: WHO, name: 'headers', title: 'Require certain headers', text: 'A schema the request headers must pass before anything else runs. A failure is a 422.', snippet: 'ft-http-headers', focus: ['headers:'] },
  { group: WHO, name: 'rateLimit', title: 'Its own rate limit', text: 'Replaces the function’s limit and the global one for this route. Set it to false to exempt the route.', snippet: 'ft-http-route-rate-limit', focus: ['rateLimit'] },
  { group: BACK, name: 'returnsJSON', title: 'Send it as it is', text: 'Set it to false to send the returned value without JSON-encoding it, for binary or already-encoded bodies.', snippet: 'ft-http-returns-json', focus: ['returnsJSON'] },
  { group: BACK, name: 'addError', title: 'Choose your status codes', text: 'Register your own error classes to choose the status and message each one sends.', snippet: 'wa-http-custom-error', more: ERRORS },
  { group: GROUP, name: 'defineHTTPRoutes', title: 'Declare a group', text: 'Groups routes under a shared basePath, auth, tags and middleware. Nested groups join their base paths and middleware.', snippet: 'wa-http-define-routes' },
  { group: GROUP, name: 'wireHTTPRoutes', title: 'Wire them in one call', text: 'Registers a map or array of routes and groups. A route’s own auth wins over its group’s.', snippet: 'wa-http-wire-route-groups' },
  { group: GROUP, name: 'tags', title: 'Choose what goes in a build', text: 'Filters routes in or out of a build, and shows up in the OpenAPI document. It has no effect at runtime.', snippet: 'ea-http-tags' },
  { group: APP, name: 'addHTTPMiddleware', title: 'Middleware by pattern', text: '* covers every route and unmatched OPTIONS requests. A pattern such as /admin/* covers what it matches. A path without * matches only that exact path.', snippet: 'wa-http-global-pattern-middleware', more: MIDDLEWARE },
  { group: APP, name: 'openAPI', title: 'An OpenAPI file for every route', text: 'Name the file in pikku.config.json, with the title, version and servers under additionalInfo. A .yml or .yaml name writes YAML and a .json name writes JSON. pikku all writes it too.', snippet: 'cfg-openapi' },
  { group: APP, name: 'pikku openapi', title: 'Write only the spec', text: 'Reads the routes and writes the file the config names. Without an openAPI block there is nothing to write, and it does nothing.', snippet: 'cmd-openapi' },
  { group: APP, name: 'cors', title: 'Cross-origin requests', text: 'Sets CORS headers and answers preflight requests with a 204. It refuses a wildcard origin together with credentials.', snippet: 'co-cors-global' },
  { group: APP, name: 'requireOrigin', title: 'Only from your own site', text: 'Rejects with a 403 unless the Origin header is the app’s own host or one you list.', snippet: 'requireOrigin' },
  { group: HOST, name: 'maxBodySize', title: 'Cap the body', text: '10 MiB by default when Pikku reads a web Request. A larger body is a 413.', snippet: 'ft-http-host', focus: ['maxBodySize'] },
  { group: HOST, name: 'exposeErrors', title: 'See 500 errors in development', text: 'Includes the message of a 500 in the response. On by default outside production, and always off in production.', snippet: 'ft-http-host', focus: ['exposeErrors'] },
  { group: HOST, name: 'respondWith404', title: 'Let the host handle the rest', text: 'Set it to false and an unmatched route falls through to your server’s own handlers.', snippet: 'ft-http-host', focus: ['respondWith404'] },
  { group: HOST, name: 'coerceDataFromSchema', title: 'Convert query strings', text: 'On by default. Turns query and path strings into the numbers and booleans your schema asks for.', snippet: 'ft-http-host', focus: ['coerceDataFromSchema'] },
  { group: HOST, name: 'trustInboundTraceparent', title: 'Continue a caller’s trace', text: 'Off by default, because a client can set the traceparent header.', snippet: 'ft-http-host', focus: ['trustInboundTraceparent'] },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(PROPERTIES, [
  [ROUTE, 'The route'],
  [WHO, 'Who gets in'],
  [BACK, 'What comes back'],
  [GROUP, 'Groups of routes'],
  [APP, 'App-wide'],
  [HOST, 'On the host'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'A route with sse: true always streams, so a client that wants one JSON answer cannot use it. Wire the same function on a second route, and have it stream only when it is given a channel.' },
  { text: 'On a stream, what the function returns is not written to it. Send the last message with channel.send, and call channel.close when the stream has an end; an open-ended stream is left for the client to close.' },
  { text: 'Once a stream is open, an error can no longer be a status code. It arrives as an error frame followed by done, and only a registered error’s message reaches the client. Anything else is reported as Internal server error. With streamProtocol set to agui the failure is one RUN_ERROR event.' },
  { text: 'The OpenAPI file has no request bodies. Path and query parameters are typed as strings, every operation gets a generated description, and permissions, a route’s own auth and examples are not in it.' },
  { text: 'Every route in the OpenAPI file shares the same two security schemes, an x-api-key header and a bearer token, either of which satisfies it. Replace them with additionalInfo.securitySchemes and additionalInfo.security.' },
  { text: 'An operation’s tags come from the wiring’s tags, or the first segment of its path. A function’s own title, description and tags do not change the file.' },
]

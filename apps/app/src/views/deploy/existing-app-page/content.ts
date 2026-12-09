import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against @pikku/core 0.12.166 (wirings/http/http-runner), @pikku/express-middleware 0.12.11,
   @pikku/fastify-plugin 0.12.11, @pikku/next 0.12.13 and @pikku/cli 0.12.221 (runtimes/nextjs, the rpcFile client),
   and by running packages/functions/servers/{express,fastify,bun}.ts against a copy of the shop with a fresh database. */


/** The cappuccino cups, answered by getItem from inside an Express app the shop already had. */
export const STORY: DeckItem[] = [
  { name: 'Install', title: 'Add one package to the server you have', text: 'The adapter takes Express as a peer, so it brings no second server with it.', snippet: 'cmd-ea-express-install' },
  { name: 'Generate', title: 'pikku all writes the bootstrap', text: 'Besides the clients, it writes pikku-bootstrap.gen.ts: one import that registers every route, function, schema and permission it found.', snippet: 'cmd-sdk' },
  { name: 'Start', title: 'Create the services once, at startup', text: 'Import the bootstrap, then call your createSingletonServices. The shop passes in what pikku dev would have handed it: the generated createLocalServices fills in queues, workflows and the rest over its own database.', snippet: 'ea-file-start', focus: ['pikku-bootstrap.gen.js', 'createLocalServices({}', 'createSingletonServices(config'] },
  { name: 'Mount', title: 'Hand the rest of the requests to Pikku', text: 'Your own routes come first. pikkuExpressMiddleware goes last and answers the routes the shop wired with wireHTTP, with the same middleware, permissions and schemas as under pikku dev.', snippet: 'ea-file-express', focus: ['express.json()', "app.get('/health'", 'pikkuExpressMiddleware({ logger })'], main: true },
  { name: 'Run it', title: 'One process, both sets of routes', text: 'GET /health is answered by Express. GET /items/itm_cup is answered by getItem with the cups. POST /orders without a session is refused with MissingSessionError, as it is under pikku dev, and a path nobody wired gets a 404 from Pikku.', snippet: 'cmd-ea-express' },
]

const EXPRESS = 'express'
const FASTIFY = 'fastify'
const FETCH = 'fetch'
const NEXT = 'next'
const START = 'start'
const OWN = 'own'
const IMPORTS = 'imports'
const CUSTOM = 'custom'

const KINDS: DeckItem[] = [
  { group: EXPRESS, name: 'pikkuExpressMiddleware', title: 'Middleware for Express 5', text: 'Reads the body Express already parsed, so express.json() goes before it. Mount it after your own routes.', snippet: 'ea-file-express', focus: ['pikkuExpressMiddleware'] },
  { group: EXPRESS, name: 'bun add', title: 'The package', text: '@pikku/express-middleware, beside the express you have.', snippet: 'cmd-ea-express-install' },
  { group: FASTIFY, name: 'pikkuFastifyPlugin', title: 'A plugin for Fastify 5', text: 'Registers one catch-all route, so the routes you declare yourself still match first. Options go under pikku.', snippet: 'ea-file-fastify', focus: ['register(pikkuFastifyPlugin'] },
  { group: FASTIFY, name: 'bun add', title: 'The package', text: '@pikku/fastify-plugin, beside the fastify you have.', snippet: 'cmd-ea-fastify-install' },
  { group: FETCH, name: 'fetch', title: 'Anything that hands you a web Request', text: 'fetch from @pikku/core/http takes a Request and returns a Response. Here it sits behind Bun’s own server, which serves a module whose default export has a fetch.', snippet: 'ea-file-bun', focus: ['pikku(request)', 'export default'] },
  { group: FETCH, name: 'PikkuBunServer', title: 'Or let Pikku own the Bun server', text: 'From @pikku/bun-server. Give it port, and optionally hostname and healthCheckPath, which answers {"ok":true}, with the logger. enableExitOnSignals stops the singleton services before the process exits. It can mount an MCP server at mcpPath, /mcp unless you say otherwise, when you pass the generated mcp.gen.json as mcpJson.', snippet: 'ea-file-bun-server', focus: ['new PikkuBunServer', 'enableExitOnSignals', 'server.start'] },
  { group: FETCH, name: 'bun run', title: 'Run it', text: 'Bun serves the default export on the port it names.', snippet: 'cmd-ea-bun' },
  { group: NEXT, name: 'nextBackendFile', title: 'Name the file to write', text: 'Next.js runs your functions in its own server process. Set clientFiles.nextBackendFile, and install @pikku/next.', snippet: 'cfg-ea-next' },
  { group: NEXT, name: 'pikku nextjs', title: 'Write the helper', text: 'Writes pikku(), with get, post, patch and del typed against your routes and staticGet for pages that read no headers, and pikkuAPIRequest to export as GET and POST from a catch-all API route. Services are created on the first call.', snippet: 'cmd-ea-next' },
  { group: NEXT, name: 'getSession', title: 'Read the session in middleware', text: 'getSession(request, singletonServices, middleware) from @pikku/next/pikku-session runs the session middleware you pass, such as authBearer, over a Next.js request and returns the session it sets, so middleware.ts and API routes can tell who is calling.' },
  { group: CUSTOM, name: 'fetchData', title: 'Wrap the request and the response', text: 'For a server with no adapter. Your runtime implements PikkuHTTPRequest and PikkuHTTPResponse around its own objects, and fetchData from @pikku/core/http does the rest: it finds the route, checks permissions and the session, validates the input and writes the answer or the mapped error. It needs the bootstrap imported and the services created first. Pass a web Request instead and it wraps it for you. The Express adapter is the worked example.', snippet: 'cr-http' },
  { group: CUSTOM, name: 'runQueueJob', title: 'Run a job from your own queue', text: 'Call it from your worker’s processor with the job: its id, the queue name and the data. It runs the wired worker and throws what the worker threw, so your backend can apply its own retry policy. Pass updateProgress to carry progress back. registerQueueWorkers from @pikku/core/queue checks each worker’s config against the mapping you give it, a QueueConfigMapping of supported, unsupported and fallback options, and calls you once per worker. The pg-boss adapter maps batchSize to its concurrency and pollInterval, in milliseconds, to seconds, and explains the options it cannot honour.', snippet: 'cr-queue' },
  { group: CUSTOM, name: 'runScheduledTask', title: 'Run a scheduled task on your own clock', text: 'getScheduledTasks lists the wired tasks, with the cron line each one carries. Hand each to your cron library, and call runScheduledTask with the name on every tick. On serverless that is all there is, because the platform does the scheduling. Your own server can start from InMemorySchedulerService.', snippet: 'cr-cron' },
  { group: CUSTOM, name: 'runLocalChannel', title: 'Hold the sockets yourself', text: 'For a runtime that keeps WebSocket connections in the process. On the upgrade, runLocalChannel checks the route and the session and gives you a handler, or nothing if it refused. Register how to send and close, call open, hand each message to message and write back what it returns, and call close when the socket goes. The uWS handler also attaches each channel to the process’s event hub, so a published message reaches the socket; copy that from its source. Serverless runtimes keep channel state in a store instead.', snippet: 'cr-channel' },
  { group: IMPORTS, name: '#pikku/*', title: 'Let your imports reach the generated files', text: 'Your code imports from one door per concern, such as #pikku/function and #pikku/http, and the alias maps them onto the generated .pikku folder. The shop does it with tsconfig paths. A package.json imports map does the same when the .pikku folder sits inside the package, and it works at runtime without a bundler, so use it where the runtime does not read tsconfig paths. The first entry lets a .js specifier reach the generated .ts file, and there is no bare #pikku, only subpaths.', snippet: 'cfg-ts-paths', focus: ['"paths"', '"#pikku/*.js"', '"#pikku/*"'] },
  { group: IMPORTS, name: 'a door, not @pikku/core', title: 'Import from the door', text: 'The generated door is typed against your own session, services and function names, so a wrong route parameter is a compile error. The same helper imported straight from @pikku/core gets you the generic version. Concrete services you pass in during setup, such as ConsoleLogger, LocalSecretService and LocalVariablesService, really do come from @pikku/core/services. In a monorepo, packageMappings in pikku.config.json maps each source directory to the package that publishes it, so generated imports between packages become package names.' },
  { group: START, name: 'VITE_API_URL', title: 'Where the server is', text: 'The generated client uses VITE_API_URL when the build inlined one, and otherwise the page’s own origin plus /api. Rendering on the server has no page to go by, so set PIKKU_API_URL or VITE_API_URL there, or the call throws.' },
  { group: START, name: 'toTanStackStartAuthHandler', title: 'Mount Better Auth as a route', text: 'From @pikku/tanstack-start. Wrap your auth instance and map both GET and POST of the /api/auth/$ server route to it. For a Pikku Better Auth factory, also pass your createConfig and createSingletonServices, and it builds them on the first request. Add tanstackStartCookies, from better-auth/tanstack-start, to the plugins.' },
  { group: START, name: 'rpcFile', title: 'Call it from loaders', text: 'The shop’s app is TanStack Start. pikku all writes an RPC client for it that works on both sides: one client in the browser, and on the server a new one per request that forwards the visitor’s cookie.', snippet: 'cfg-ea-rpc' },
  { group: START, name: 'rpc().invoke', title: 'A typed call in a loader', text: 'The function name and its input are checked against the shop’s RPC map, as on the typed SDKs page.', snippet: 'ea-start-loader', more: { to: '/clients/sdks', label: 'See the typed SDKs' } },
  { group: OWN, name: 'PikkuExpressServer · PikkuFastifyServer · PikkuUWSServer', title: 'Let Pikku own the server', text: 'From @pikku/express, @pikku/fastify and @pikku/uws. Give it the config and the logger, then init() and start(), and stop() when you shut down. port and hostname are required, and server.app is the underlying app, for routes of your own. Its health route answers at healthCheckPath, /health-check when you leave it out.' },
  { group: OWN, name: 'limits · content · enableCors', title: 'What the Express server adds', text: 'limits sets the size of json, xml and urlencoded bodies, 1mb each unless you say otherwise. content serves local files with enableStaticAssets, and enableCors takes the cors package’s options.' },
]

const SECTIONS = [
  { group: EXPRESS, title: 'Express', label: 'Express' },
  { group: FASTIFY, title: 'Fastify', label: 'Fastify' },
  { group: FETCH, title: 'Bun, and any fetch handler', label: 'Bun' },
  { group: NEXT, title: 'Next.js', label: 'Next.js' },
  { group: START, title: 'TanStack Start', label: 'TanStack Start' },
  { group: OWN, title: 'Pikku as the server', label: 'Own server' },
  { group: CUSTOM, title: 'A runtime of your own', label: 'Own runtime' },
  { group: IMPORTS, title: 'Importing the generated code', label: 'Imports' },
]

export const KIND_GROUPS = inGroups(KINDS, SECTIONS.map((s) => [s.group, s.title]))
  .map((item, i) => ({ ...item, anchor: `with-${SECTIONS[i].group}` }))

const OPTS = 'options'
const OPTIONS: DeckItem[] = [
  { group: OPTS, name: 'respondWith404', title: 'Answer paths nobody wired', text: 'On by default: an unmatched path gets a 404 from Pikku.', snippet: 'ea-options', focus: ['respondWith404'] },
  { group: OPTS, name: 'logRoutes', title: 'List the routes at startup', text: 'Logs every wired route once, when the adapter is created.', snippet: 'ea-options', focus: ['logRoutes'] },
  { group: OPTS, name: 'loadSchemas', title: 'Compile the schemas early', text: 'Compiles every input and output schema when the adapter is created, not on the first call that needs one.', snippet: 'ea-options', focus: ['loadSchemas'] },
  { group: OPTS, name: 'coerceDataFromSchema', title: 'Turn query strings into numbers', text: 'On by default: a path or query value becomes the type its schema says.', snippet: 'ea-options', focus: ['coerceDataFromSchema'] },
  { group: OPTS, name: 'exposeErrors', title: 'Show what failed, while developing', text: 'Puts the message and stack of a 5xx in the response. It is ignored in production.', snippet: 'ea-options', focus: ['exposeErrors'] },
  { group: OPTS, name: 'maxBodySize', title: 'Cap the request body', text: 'In bytes, 10 MB when left out. A larger body gets a 413. Fastify takes it as its bodyLimit too.', snippet: 'ea-fastify-options', focus: ['maxBodySize'] },
  { group: OPTS, name: 'trustInboundTraceparent', title: 'Continue a caller’s trace', text: 'Off by default, because the traceparent header is whatever the caller sent.', snippet: 'ea-options', focus: ['trustInboundTraceparent'] },
]

export const OPTION_GROUPS = inGroups(OPTIONS, [[OPTS, 'Options every adapter takes']])

export const JUMPS = [
  { id: 'how-it-works', label: 'How it works' },
  ...SECTIONS.map((s) => ({ id: `with-${s.group}`, label: s.label })),
  { id: 'options', label: 'Options' },
]

export const GOTCHAS: Gotcha[] = [
  { text: 'The Express middleware ends every response it sees and then calls next(), so a route added after it never answers: Express throws ERR_HTTP_HEADERS_SENT. respondWith404: false does not help; the response goes out empty with a 200. Mount it last.' },
  { text: 'Express hands Pikku the body it parsed. Without express.json() before the middleware, a JSON body arrives empty.' },
  { text: 'pikkuServerLifecycle hooks run under pikku dev and pikku serve only. In your own server, do that work before you start listening.' },
  { text: 'The generated Next.js helper calls createSingletonServices(config) with nothing passed in, so your factory has to build every service it needs itself.' },
  { text: 'createLocalServices is what pikku dev uses: its queue, scheduler and triggers live in memory and go when the process stops.' },
]

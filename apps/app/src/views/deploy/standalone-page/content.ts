import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const FRONTENDS = { to: '/docs/pikku-cli/configuration#frontends', label: 'Read more about the frontends config' }
const NATIVE = { to: '/docs/deploy/native-apps', label: 'Read more about native apps' }

/**
 * What `pikku deploy apply --provider standalone` does, in the order it does it, then what the binary does on the host
 * (@pikku/deploy-standalone adapter.ts and runtime/cli.ts, @pikku/cli build-pipeline.ts and deploy/frontend-assets.ts).
 */
export const STORY: DeckItem[] = [
  { name: 'Find the database', gist: 'SQLite or Postgres, never both', title: 'It works out which database to open', text: 'A standalone binary has no host to hand it a database, so it opens its own. It looks where pikku dev looks: sqliteDb or postgresUrl in your createConfig first, then a db/sqlite or db/postgres migrations folder. Declaring both is refused rather than guessed at. Only the engine travels: the path you used locally means nothing on the target machine.', snippet: 'cmd-db-generate' },
  { name: 'One unit', gist: 'The whole app, nothing extra', title: 'Everything goes into one unit', text: 'The cloud providers cut your app into many units. Standalone keeps one: every function, wiring, scheduled task and queue worker, so the shop’s cancelOrder sits beside the checkout and the daily report. Test scenarios stay out, and the bundle keeps only the code your functions reach.', snippet: 'cancelOrder', more: { to: '/core/treeshaking', label: 'Read more about tree-shaking' } },
  { name: 'Take the built app', gist: 'The frontend that sets serve', title: 'Your web app goes in as files', anchor: 'frontend', text: 'The frontend in pikku.config.json that sets serve is read from its dist folder, as a single-page or static site. Pikku does not build it for you: run its build first, or the deploy stops. Each built file gets its own embed line, so the files end up inside the binary and are served from the API’s own origin. No CORS, and cookies stay first-party.', more: FRONTENDS, snippet: 'cfg-frontend-serve' },
  { name: 'Compile', gist: 'bun build --compile', title: 'The bundle becomes one executable', text: 'The bundle is compiled with bun build --compile into one file that needs nothing installed on the target machine, not even Bun. Set PIKKU_COMPILE_TARGET, for example bun-linux-x64, to build for another platform than your own.', main: true, snippet: 'cmd-sa-linux' },
  { name: 'Hand it to the desktop app', gist: 'Only for native.bundleServer', title: 'A desktop app can carry the same binary', anchor: 'desktop', text: 'If a frontend’s native config sets bundleServer, the compiled binary is copied into that app’s Tauri project as a sidecar. The desktop app starts it on 127.0.0.1, waits for the port it reports, points its window there and stops it when the window closes. The sidecar is built for the machine you build on. Mobile apps never carry the server: they bundle the UI and call a deployed API.', more: NATIVE, snippet: 'cfg-bundle-server' },
  { name: 'Pack the folder', gist: 'Binary, migrations, a zip', title: 'You get one folder, and a zip of it', text: 'Under .deploy/standalone you get the binary, the migrations beside it in db/, a config/.env.example with PORT and HOST, and a zip of the whole folder when zip is installed. Copy it to a machine and run the binary.', snippet: 'cmd-sa-build' },
  { name: 'Serve', gist: 'API, app, jobs, one process', title: 'It runs as one process', text: 'Started with no command, the binary serves the API and the web app on PORT, 3000 by default. Cron schedules and queue workers run inside the same process. With a database, workflow runs are stored in it and survive a restart. It listens on HOST, then the hostname your config sets, then 0.0.0.0.', main: true, snippet: 'cmd-binary-data' },
  { name: 'Operate', gist: 'migrate, status, backup', title: 'The binary looks after its own database', text: 'The same file answers version, help, db migrate, db status and, for SQLite, backup <path>. A migration marked destructive is refused unless you pass --allow-destructive. There is deliberately no command that calls a function: that would skip auth, sessions and middleware.', snippet: 'cmd-binary-db' },
]

const RUN = 'running the build'
const CONFIG = 'pikku.config.json'
const HOST = 'on the machine'

/** What you set to get there, grouped by where it lives. */
export const SETTINGS: DeckItem[] = [
  { group: RUN, name: '--provider standalone', title: 'Pick standalone', text: 'Passed to pikku deploy apply, or set once as deploy.provider in pikku.config.json.', snippet: 'cmd-sa-build' },
  { group: RUN, name: '@pikku/deploy-standalone', title: 'Add the provider', text: 'Installed as a dev dependency, because it only runs at build time.', snippet: 'cmd-sa-install' },
  { group: RUN, name: '--runtime bun', title: 'The only runtime', text: 'Bun is the only runtime the standalone provider builds for, so this flag can only say bun. Bun has to be installed where you build.', snippet: 'cmd-sa-build' },
  { group: RUN, name: 'PIKKU_COMPILE_TARGET', title: 'Build for another platform', text: 'Handed to bun build --compile as its target, such as bun-linux-x64. Without it, the binary is for the machine you build on.', snippet: 'cmd-sa-linux' },
  { group: CONFIG, name: 'frontends.<name>.serve', title: 'The app it carries', text: 'A URL prefix and a single-page fallback. At most one frontend sets it, and its kind must be spa or static.', more: FRONTENDS, snippet: 'cfg-frontend-serve' },
  { group: CONFIG, name: 'native.bundleServer', title: 'Put the server in the desktop app', text: 'On a frontend’s native config. Desktop only. Each standalone build copies the fresh binary into that app as its sidecar.', more: NATIVE, snippet: 'cfg-bundle-server' },
  { group: CONFIG, name: 'backends.<name>.deploy.embed', title: 'Carry other files', text: 'Extra files compiled into the binary by name. The running app finds each one through a PIKKU_EMBEDDED_<NAME> variable.', snippet: 'cfg-deploy-embed' },
  { group: HOST, name: 'PORT / HOST', title: 'Where it listens', text: 'PORT defaults to 3000. HOST wins over the hostname in your config, which wins over 0.0.0.0.', snippet: 'cmd-sa-port' },
  { group: HOST, name: 'PIKKU_DATA_DIR', title: 'Where SQLite lives', text: 'The folder for the database file. Point it somewhere that outlives a release, so a new binary does not replace your data. PIKKU_DATABASE_FILE names the file outright.', snippet: 'cmd-binary-data' },
  { group: HOST, name: 'DATABASE_URL', title: 'Postgres instead', text: 'A Postgres build reads its connection string here and fails by name if it is missing. Back it up with pg_dump; backup is for SQLite only.', snippet: 'cmd-sa-postgres' },
  { group: HOST, name: 'PIKKU_MIGRATIONS_DIR', title: 'Migrations somewhere else', text: 'Only needed when the db folder is not beside the binary.', snippet: 'cmd-sa-migrations' },
  { group: HOST, name: 'PIKKU_OTLP_ENDPOINT', title: 'Send traces out', text: 'With no endpoint the binary opens no connection. A non-loopback endpoint also needs PIKKU_OTLP_ALLOW_REMOTE=1 and https. Only the serve command traces.', more: { to: '/core/analytics', label: 'Read more about telemetry' }, snippet: 'cmd-sa-otlp' },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(SETTINGS, [
  [RUN, 'Running the build'],
  [CONFIG, 'pikku.config.json'],
  [HOST, 'On the machine'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'pikku dev, pikku serve and container builds run on @pikku/node-http-server, a plain node:http server. If you start it yourself, give it port and hostname. It allows 30 seconds for the headers and for a whole request, holds an idle connection for 65 seconds, closes a socket after 1000 requests, and on stop gives requests in flight 10 seconds before it closes them. headersTimeout, requestTimeout, keepAliveTimeout, maxRequestsPerSocket and shutdownGracePeriodMs change each of these.' },
  { text: 'On that server healthCheckPath, when set, answers {"ok":true}; without it there is no health route. For WebSockets, pass configureServer in its options and attach the channel handler from @pikku/ws to the server it gives you.' },
  { text: 'With content configured, signed asset reads are checked against a JWT service: contentSigningJWT in its options, or else singletonServices.jwt. With neither, every signed read is refused.' },
  { text: 'Your pikkuServerLifecycle hooks run in the binary: beforeStart after the services are built and before the port opens, afterStart once it is listening, beforeStop while the services are still up, and afterStop after the services and the server have stopped. Calling the database or the queue in afterStop is a use after close. Put anything that needs a live service in beforeStop. A hook that throws is logged and shutdown carries on.' },
  { text: 'The CLI finds the hook by reading your source, never by running it. It has to be an exported const initialised with a direct call to pikkuServerLifecycle, in a file the CLI scans, so a re-export, a conditional or a factory that returns it is not found. Read configuration through the variables service, not process.env.' },
]

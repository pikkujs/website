import type { StoryItem } from '@/components/Story/ScrollStory'
import type { Limit } from '@/components/Story/Limits'

const DEPLOY = { to: '/docs/deploy', label: 'Read more about deploying' }
const FRONTENDS = { to: '/docs/pikku-cli/configuration#frontends', label: 'Read more about the frontends config' }
const NATIVE = { to: '/docs/deploy/native-apps', label: 'Read more about native apps' }

/**
 * What `pikku deploy apply --provider standalone` does, in the order it does it, then what the binary does on the host
 * (@pikku/deploy-standalone adapter.ts and runtime/cli.ts, @pikku/cli build-pipeline.ts and deploy/frontend-assets.ts).
 */
export const STORY: StoryItem[] = [
  { name: 'Find the database', gist: 'SQLite or Postgres, never both', title: 'It works out which database to open', text: 'A standalone binary has no host to hand it a database, so it opens its own. It looks where pikku dev looks: sqliteDb or postgresUrl in your createConfig first, then a db/sqlite or db/postgres migrations folder. Declaring both is refused rather than guessed at. Only the engine travels: the path you used locally means nothing on the target machine.', more: DEPLOY },
  { name: 'One unit', gist: 'The whole app, nothing extra', title: 'Everything goes into one unit', text: 'The cloud providers cut your app into many units. Standalone keeps one: every function, wiring, scheduled task and queue worker, so the shop’s cancelOrder sits beside the checkout and the daily report. Test scenarios stay out, and the bundle keeps only the code your functions reach.', snippet: 'cancelOrder', more: { to: '/core/treeshaking', label: 'Read more about tree-shaking' } },
  { name: 'Take the built app', gist: 'The frontend that sets serve', title: 'Your web app goes in as files', anchor: 'frontend', text: 'The frontend in pikku.config.json that sets serve is read from its dist folder, as a single-page or static site. Pikku does not build it for you: run its build first, or the deploy stops. Each built file gets its own embed line, so the files end up inside the binary and are served from the API’s own origin. No CORS, and cookies stay first-party.', more: FRONTENDS },
  { name: 'Compile', gist: 'bun build --compile', title: 'The bundle becomes one executable', text: 'The bundle is compiled with bun build --compile into one file that needs nothing installed on the target machine, not even Bun. Set PIKKU_COMPILE_TARGET, for example bun-linux-x64, to build for another platform than your own.', main: true, more: DEPLOY },
  { name: 'Hand it to the desktop app', gist: 'Only for native.bundleServer', title: 'A desktop app can carry the same binary', anchor: 'desktop', text: 'If a frontend’s native config sets bundleServer, the compiled binary is copied into that app’s Tauri project as a sidecar. The desktop app starts it on 127.0.0.1, waits for the port it reports, points its window there and stops it when the window closes. The sidecar is built for the machine you build on. Mobile apps never carry the server: they bundle the UI and call a deployed API.', more: NATIVE },
  { name: 'Pack the folder', gist: 'Binary, migrations, a zip', title: 'You get one folder, and a zip of it', text: 'Under .deploy/standalone you get the binary, the migrations beside it in db/, a config/.env.example with PORT and HOST, and a zip of the whole folder when zip is installed. Copy it to a machine and run the binary.', more: DEPLOY },
  { name: 'Serve', gist: 'API, app, jobs, one process', title: 'It runs as one process', text: 'Started with no command, the binary serves the API and the web app on PORT, 3000 by default. Cron schedules and queue workers run inside the same process. With a database, workflow runs are stored in it and survive a restart. It listens on HOST, then the hostname your config sets, then 0.0.0.0.', main: true },
  { name: 'Operate', gist: 'migrate, status, backup', title: 'The binary looks after its own database', text: 'The same file answers version, help, db migrate, db status and, for SQLite, backup <path>. A migration marked destructive is refused unless you pass --allow-destructive. There is deliberately no command that calls a function: that would skip auth, sessions and middleware.', more: DEPLOY },
]

const RUN = 'running the build'
const CONFIG = 'pikku.config.json'
const HOST = 'on the machine'

/** What you set to get there, grouped by where it lives. */
export const SETTINGS: StoryItem[] = [
  { group: RUN, name: '--provider standalone', title: 'Pick standalone', text: 'Passed to pikku deploy apply, or set once as deploy.provider in pikku.config.json. Install @pikku/deploy-standalone as a dev dependency; it only runs at build time.', more: DEPLOY },
  { group: RUN, name: '--runtime bun', title: 'The only runtime', text: 'Bun is the only runtime the standalone provider builds for, so this flag can only say bun. Bun has to be installed where you build.' },
  { group: RUN, name: 'PIKKU_COMPILE_TARGET', title: 'Build for another platform', text: 'Handed to bun build --compile as its target, such as bun-linux-x64. Without it, the binary is for the machine you build on.' },
  { group: CONFIG, name: 'frontends.<name>.serve', title: 'The app it carries', text: 'A URL prefix and a single-page fallback. At most one frontend sets it, and its kind must be spa or static.', more: FRONTENDS },
  { group: CONFIG, name: 'native.bundleServer', title: 'Put the server in the desktop app', text: 'On a frontend’s native config. Desktop only. Each standalone build copies the fresh binary into that app as its sidecar.', more: NATIVE },
  { group: CONFIG, name: 'backends.<name>.deploy.embed', title: 'Carry other files', text: 'Extra files compiled into the binary by name. The running app finds each one through a PIKKU_EMBEDDED_<NAME> variable.' },
  { group: HOST, name: 'PORT / HOST', title: 'Where it listens', text: 'PORT defaults to 3000. HOST wins over the hostname in your config, which wins over 0.0.0.0.' },
  { group: HOST, name: 'PIKKU_DATA_DIR', title: 'Where SQLite lives', text: 'The folder for the database file. Point it somewhere that outlives a release, so a new binary does not replace your data. PIKKU_DATABASE_FILE names the file outright.' },
  { group: HOST, name: 'DATABASE_URL', title: 'Postgres instead', text: 'A Postgres build reads its connection string here and fails by name if it is missing. Back it up with pg_dump; backup is for SQLite only.' },
  { group: HOST, name: 'PIKKU_MIGRATIONS_DIR', title: 'Migrations somewhere else', text: 'Only needed when the db folder is not beside the binary.' },
  { group: HOST, name: 'PIKKU_OTLP_ENDPOINT', title: 'Send traces out', text: 'With no endpoint the binary opens no connection. A non-loopback endpoint also needs PIKKU_OTLP_ALLOW_REMOTE=1 and https. Only the serve command traces.', more: { to: '/docs/core-features/analytics', label: 'Read more about telemetry' } },
]

export const LIMITS: Limit[] = [
  { text: 'The binary is built with Bun only. There is no Node bundle to run with node.' },
  { text: 'It serves exactly one frontend, as a single-page or static site. A server-rendered frontend is refused.', to: '/docs/pikku-cli/configuration#frontends' },
  { text: 'Pikku never builds your frontend. It reads what is already in dist.' },
  { text: 'Queue jobs and cron schedules run in memory, in one process. A job still waiting when the process stops is lost. Workflow runs are kept in the database, when there is one.' },
  { text: 'The desktop sidecar is built for the machine you build on. Desktop builds are not signed or notarised and do not update themselves.', to: '/docs/deploy/native-apps' },
  { text: 'Only desktop apps can carry the server. Mobile apps call a deployed API.' },
  { text: 'backup is for SQLite. Postgres builds are backed up with pg_dump.' },
]

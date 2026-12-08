import type { StoryItem } from '@/components/Story/ScrollStory'
import type { DeckItem } from '@/components/Story/Deck'

const NATIVE = { to: '/docs/deploy/native-apps', label: 'Read more about native apps' }
const FRONTENDS = { to: '/docs/pikku-cli/configuration#frontends', label: 'Read more about the frontends config' }
const CLIENTS = { to: '/docs/pikku-cli/configuration#client-generation', label: 'Read more about generated clients' }
const STANDALONE = { to: '/docs/deploy', label: 'Read more about deploying' }

/** From a function to an app on a phone, in the order you would do it (@pikku/cli, @pikku/react, @pikku/deploy-standalone). */
export const STORY: DeckItem[] = [
  { name: 'Expose a function', gist: 'expose: true is the whole API', title: 'Mark what your apps may call', text: 'In the shop template, cancelOrder sets expose: true, so it joins the typed client the web app imports. Functions without it stay internal, however they are wired.', snippet: 'cancelOrder', focus: ['expose: true'], more: { to: '/docs/wiring/rpcs', label: 'Read more about RPC' } },
  { name: 'Generate the client', gist: 'pikku all writes the SDK', title: 'The client is generated, not written', text: 'pikku all writes a typed RPC client, a fetch client, WebSocket and realtime clients and React Query hooks for each backend. Rename getBasket’s basketId and every call that still passes the old name stops compiling.', snippet: 'rpcClient', more: CLIENTS },
  { name: 'Wire up React', gist: 'One provider, typed hooks', title: 'One provider, then hooks', text: 'createPikku and PikkuProvider from @pikku/react hand the client to every component. usePikkuQuery and usePikkuMutation are typed against your function names: the shop’s order page asks for the cancelOrder mutation and its Cancel button calls it with the order id. The frontend is Vite and React; there are no Vue or Svelte bindings.', snippet: 'co-react-provider', more: { to: '/docs/wiring/rpcs/react-query', label: 'Read more about the React hooks' } },
  { name: 'Declare the app', snippet: 'cfg-frontend', gist: 'frontends in pikku.config.json', title: 'Your apps are listed in one place', text: 'Each frontend is an entry under frontends: where it lives, where it builds to and how pikku dev starts it. pikku dev runs the API and every frontend together, and Vite proxies the API so hot reload keeps working.', more: FRONTENDS },
  { name: 'Serve it from the API', snippet: 'cfg-frontend-serve', gist: 'Same origin, first-party cookies', title: 'The server can serve the app', text: 'Give one frontend a serve setting and pikku serve and the standalone build mount its built files on the API’s own origin, so there is no CORS and cookies stay first-party. Only one frontend can be served, as a single-page or static site. Pikku reads your build output and never builds it for you.', more: FRONTENDS },
  { name: 'Make it native', snippet: 'cfg-native', gist: 'Tauri, generated beside your app', title: 'Desktop and mobile from the same app', text: 'pikku app native init writes a Tauri 2 project beside the frontend. The app can bundle the built UI, open a deployed URL, or on desktop only run the whole server inside the app. You build it yourself with tauri build. Builds are unsigned and do not update themselves.', main: true, more: NATIVE },
  { name: 'Ship one binary', snippet: 'cmd-binary', gist: 'API and app in one file', title: 'Ship it as one file', text: 'pikku deploy apply --provider standalone compiles the API, your built frontend and SQLite support into one Bun executable, with your migrations in a folder beside it. Copy the output to a machine and run it. The same binary answers db migrate, db status and backup.', main: true, more: STANDALONE },
  { name: 'Or split it', snippet: 'cfg-frontend-api-only', gist: 'API to the cloud, app elsewhere', title: 'Or put the API in the cloud', text: 'Cloudflare, AWS and Azure deploy the API only; they do not serve a frontend. Set deploy: false on the frontend to leave it out, then host the built app wherever you host static files, or point a native app at the deployed API.', more: STANDALONE },
]

const CLI = 'CLI commands'
const APP = 'each frontend'
const NAT = 'native apps'
const GEN = 'generated glue'
const BIN = 'the binary'

/** Settings and commands, grouped by where they live. */
export const PROPERTIES: StoryItem[] = [
  { group: CLI, name: 'pikku all', snippet: 'cmd-sdk', title: 'Generate the SDK', text: 'Writes each backend’s typed clients and hooks into .pikku/sdk/<backend>/exposed. Only exposed functions are in it.', more: CLIENTS },
  { group: CLI, name: 'pikku dev', snippet: 'cmd-dev', title: 'Run everything at once', text: 'Starts the API and every frontend that has a dev command. --frontend picks some, and --no-frontends runs the API alone.' },
  { group: CLI, name: 'pikku app new', snippet: 'cmd-app-new', title: 'Start a new app', text: 'Scaffolds a frontend from the starter template. pikku app list shows your apps, and pikku app build runs each app’s own build script.' },
  { group: CLI, name: 'pikku app native', snippet: 'cmd-native-init', title: 'Package an app natively', text: 'init writes the Tauri project, add adds plugins, upgrade re-syncs it and check checks identifiers.', more: NATIVE },
  { group: CLI, name: 'pikku deploy apply', snippet: 'cmd-binary', title: 'Build the binary', text: 'With --provider standalone, compiles a Bun executable with the served frontend embedded. Bun is the only runtime it builds for.', more: STANDALONE },
  { group: APP, name: 'cwd / dist', snippet: 'cfg-frontend-paths', title: 'Where it lives and builds to', text: 'The frontend’s folder and its build output, dist by default. A deploy fails if dist is missing.', more: FRONTENDS },
  { group: APP, name: 'kind', snippet: 'cfg-frontend-kind', title: 'spa, static or ssr', text: 'How it renders. Serving it from the API and bundling it into a native app take spa or static only.' },
  { group: APP, name: 'dev', snippet: 'cfg-frontend-dev', title: 'How pikku dev starts it', text: 'The command, port and health path pikku dev uses.' },
  { group: APP, name: 'serve', snippet: 'cfg-frontend-serve', title: 'Serve it from the API', text: 'A URL prefix and a single-page fallback. At most one frontend can set it.' },
  { group: APP, name: 'deploy', snippet: 'cfg-frontend-deploy', title: 'In or out of a deploy', text: 'Set it to false to keep the frontend out of a deploy. Cloudflare, AWS and Azure refuse any frontend that is not left out.' },
  { group: NAT, name: 'platforms', snippet: 'cfg-native-platforms', title: 'Where it builds', text: 'desktop (macOS, Windows and Linux), android and ios. CI builds Linux, macOS, an Android debug build and an iOS simulator build. Windows is not tested in CI.', more: NATIVE },
  { group: NAT, name: 'identifier', snippet: 'cfg-native-identifier', title: 'Its identity', text: 'One bundle id for the app on every platform, with a product name beside it.' },
  { group: NAT, name: 'plugins', snippet: 'cfg-native-plugins', title: 'Native APIs', text: 'store, dialog, clipboard, os, local notifications and geolocation everywhere; biometric, haptics, barcode scanner and NFC on mobile.' },
  { group: NAT, name: 'url', snippet: 'cmd-native-url', title: 'Open a deployed server', text: 'Nothing is bundled and sign-in works as in a browser. It needs a network.' },
  { group: NAT, name: 'bundleServer', snippet: 'cmd-native-server', title: 'The server inside the app', text: 'Desktop only. The compiled server runs beside the window on 127.0.0.1 and stops when the app closes. It is built for the machine you build on.' },
  { group: GEN, name: 'typesFile / envFile', snippet: 'cfg-client-types', title: 'Types and the API address', text: 'Input and output types for every exposed function, and apiUrl(), which reads VITE_API_URL or falls back to the page’s own origin.', more: CLIENTS },
  { group: GEN, name: 'rpcFile / authClientFile', snippet: 'cfg-client-router', title: 'Router glue', text: 'rpc() for route loaders, and Better Auth client glue. These two are for TanStack Start and Router only.' },
  { group: BIN, name: 'PIKKU_DATA_DIR', snippet: 'cmd-binary-data', title: 'Where data lives', text: 'The folder for the SQLite file and runtime state, kept between releases. Set DATABASE_URL to use Postgres instead.' },
  { group: BIN, name: 'db migrate / backup', snippet: 'cmd-binary-db', title: 'Operate it', text: 'The binary runs its own migrations, reports their status and backs up SQLite. Serving is what it does with no command.' },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS: DeckItem[] = [
  ['CLI commands', CLI],
  ['Each frontend', APP],
  ['Native apps', NAT],
  ['Generated glue', GEN],
  ['The binary', BIN],
].map(([title, group]) => ({ name: title, title, text: '', parts: PROPERTIES.filter((p) => p.group === group) }))

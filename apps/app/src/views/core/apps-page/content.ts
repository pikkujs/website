import type { StoryItem } from '@/components/Story/ScrollStory'
import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'

const FRONTENDS = { to: '/docs/pikku-cli/configuration#frontends', label: 'Read more about the frontends config' }
const CLIENTS = { to: '/docs/pikku-cli/configuration#client-generation', label: 'Read more about generated clients' }
const STANDALONE = { to: '/core/treeshaking', label: 'Read more about deploying' }

/** From a function to an app on a phone, in the order you would do it (@pikku/cli, @pikku/react, @pikku/deploy-standalone). */
export const STORY: DeckItem[] = [
  { name: 'Expose a function', gist: 'expose: true is the whole API', title: 'Mark what your apps may call', text: 'In the shop template, cancelOrder sets expose: true, so it joins the typed client the web app imports. Functions without it stay internal, however they are wired.', snippet: 'cancelOrder', focus: ['expose: true'], more: { to: '/wires/rpc', label: 'Read more about RPC' } },
  { name: 'Use the typed client', gist: 'Hooks from the typed SDK', title: 'The app calls it through the generated client', text: 'pikku all writes the typed SDK, and @pikku/react hands it to every component. The shop’s order page asks for the cancelOrder mutation by name and its Cancel button calls it with the order id. The frontend is Vite and React; there are no Vue or Svelte bindings. What each generated client checks is on the typed SDKs page.', snippet: 'ft-rpc-react', more: { to: '/clients/sdks', label: 'Read about the typed SDKs' } },
  { name: 'Declare the app', snippet: 'cfg-frontend', gist: 'frontends in pikku.config.json', title: 'Your apps are listed in one place', text: 'Each frontend is an entry under frontends: where it lives, where it builds to and how pikku dev starts it. pikku dev runs the API and every frontend together, and Vite proxies the API so hot reload keeps working.', more: FRONTENDS },
  { name: 'Serve it from the API', snippet: 'cfg-frontend-serve', gist: 'Same origin, first-party cookies', title: 'The server can serve the app', text: 'Give one frontend a serve setting and pikku serve and the standalone build mount its built files on the API’s own origin, so there is no CORS and cookies stay first-party. Only one frontend can be served, as a single-page or static site. Pikku reads your build output and never builds it for you.', more: FRONTENDS },
  { name: 'Make it native', snippet: 'cfg-native', gist: 'Tauri, generated beside your app', title: 'Desktop and mobile from the same app', text: 'pikku app native init writes a Tauri 2 project beside the frontend. The app can bundle the built UI, open a deployed URL, or on desktop only run the whole server inside the app. You build it yourself with tauri build. Builds are unsigned and do not update themselves.', main: true },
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
  { group: CLI, name: 'pikku dev', snippet: 'cmd-dev', title: 'Run everything at once', text: 'Starts the API and every frontend that has a dev command. --frontend picks some, and --no-frontends runs the API alone.' },
  { group: CLI, name: 'pikku app new', snippet: 'cmd-app-new', title: 'Start a new app', text: 'Scaffolds a frontend from the starter template. pikku app list shows your apps, and pikku app build runs each app’s own build script.' },
  { group: CLI, name: 'pikku app native', snippet: 'cmd-native-init', title: 'Package an app natively', text: 'init writes the Tauri project, add adds plugins, upgrade re-syncs it and check checks identifiers.' },
  { group: CLI, name: 'pikku deploy apply', snippet: 'cmd-binary', title: 'Build the binary', text: 'With --provider standalone, compiles a Bun executable with the served frontend embedded. Bun is the only runtime it builds for.', more: STANDALONE },
  { group: APP, name: 'cwd / dist', snippet: 'cfg-frontend-paths', title: 'Where it lives and builds to', text: 'The frontend’s folder and its build output, dist by default. A deploy fails if dist is missing.', more: FRONTENDS },
  { group: APP, name: 'kind', snippet: 'cfg-frontend-kind', title: 'spa, static or ssr', text: 'How it renders. Serving it from the API and bundling it into a native app take spa or static only.' },
  { group: APP, name: 'dev', snippet: 'cfg-frontend-dev', title: 'How pikku dev starts it', text: 'The command, port and health path pikku dev uses.' },
  { group: APP, name: 'serve', snippet: 'cfg-frontend-serve', title: 'Serve it from the API', text: 'A URL prefix and a single-page fallback. At most one frontend can set it.' },
  { group: APP, name: 'deploy', snippet: 'cfg-frontend-deploy', title: 'In or out of a deploy', text: 'Set it to false to keep the frontend out of a deploy. Cloudflare, AWS and Azure refuse any frontend that is not left out.' },
  { group: NAT, name: 'platforms', snippet: 'cfg-native-platforms', title: 'Where it builds', text: 'desktop (macOS, Windows and Linux), android and ios. CI builds Linux, macOS, an Android debug build and an iOS simulator build. Windows is not tested in CI.' },
  { group: NAT, name: 'identifier', snippet: 'cfg-native-identifier', title: 'Its identity', text: 'One bundle id for the app on every platform, with a product name beside it.' },
  { group: NAT, name: 'plugins', snippet: 'cfg-native-plugins', title: 'Native APIs', text: 'store, dialog, clipboard, os, local notifications and geolocation everywhere; biometric, haptics, barcode scanner and NFC on mobile. Call each through its @tauri-apps/plugin-* package, behind a check for window.__TAURI_INTERNALS__ so the same build runs in a browser. An unknown name is refused.' },
  { group: NAT, name: 'url', snippet: 'cmd-native-url', title: 'Open a deployed server', text: 'Nothing is bundled and sign-in works as in a browser. It needs a network.' },
  { group: NAT, name: 'bundleServer', snippet: 'cmd-native-server', title: 'The server inside the app', text: 'Desktop only. The compiled server runs beside the window on 127.0.0.1 and stops when the app closes. It is built for the machine you build on. The shell starts it on a free port (PORT=0) and opens the window once it says it is ready, so the app and the API share one origin and cookies stay first-party. A second launch focuses the open window, the server exits when the shell does, and PIKKU_DATA_DIR points at the app-data directory for the database and uploads.' },
  { group: GEN, name: 'envFile', snippet: 'cfg-client-types', title: 'The API address', text: 'apiUrl(), which reads VITE_API_URL or falls back to the page’s own origin. The typesFile beside it is on the typed SDKs page.', more: CLIENTS },
  { group: GEN, name: 'rpcFile / authClientFile', snippet: 'cfg-client-router', title: 'Router glue', text: 'rpc() for route loaders, and Better Auth client glue. These two are for TanStack Start and Router only.' },
  { group: GEN, name: 'UI packages', title: 'Optional pieces for the screens', text: '@pikku/mantine has Mantine components whose text props take a message, @pikku/react-layout-panel has a shell, panels and a phone tab bar, @pikku/workflow-graph draws a workflow as a graph, @pikku/assistant-ui is a chat for your agents, and @pikku/voice-agents is the microphone and playback for voice. An app can use @pikku/react alone.' },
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

export const GOTCHAS: Gotcha[] = [
  { text: 'A bundled app’s page is served from tauri://localhost on macOS, iOS and Linux and http://tauri.localhost on Windows and Android, so your API is cross-origin. Authenticate with a bearer token kept in the store plugin, allow both origins in CORS, read the API address from a build-time variable such as VITE_API_URL, and expect social sign-in to leave through the system browser and return by a deep link. The bundled server and a deployed url app avoid all of this.' },
  { text: 'An ssr frontend cannot be bundled, because the app has no server to render it. init refuses it: use url, or build it as a single-page app. url and bundleServer cannot be combined, and bundleServer is refused with android or ios.' },
  { text: 'iOS ends the app the first time a plugin is used without its consent string. init writes placeholder wording into src-tauri/Info.ios.plist, such as NSFaceIDUsageDescription, NSCameraUsageDescription, NFCReaderUsageDescription and NSLocationWhenInUseUsageDescription, and then leaves the file to you: reword it, because that text is shown to the person asked. Adding a plugin later does not rewrite it, so add the key by hand. NFC on iOS also needs the Near Field Communication Tag Reading capability, which is a signing concern.' },
  { text: 'biometric only authenticates a person and stores nothing, so a biometric check in front of a screen the server would show anyone is decoration: authorise the session on the server. notification is local only; push is separate native work.' },
  { text: 'The identifier is the bundle id on every platform and the Android applicationId, so it follows Android’s rules: no hyphens, no segment that starts with a digit, no Java keyword, and macOS refuses one ending in .app. Two apps sharing one replace each other on install. You can change it until the first store release, and never afterwards. If you change it after tauri android init, check reports that gen/android was built for the old one: delete it and run init again.' },
  { text: 'src-tauri is committed and yours. Pikku rewrites only src/pikku.rs, capabilities/pikku.json and pikku-mobile.json, the marked plugin blocks in Cargo.toml, a few tauri.conf.json keys (identifier, productName, frontendDist, externalBin) and missing @tauri-apps entries in package.json, on every add and upgrade. Keep your own crates outside the markers. gen/android and gen/apple are yours as well; commit them, because signing settings live there.' },
  { text: 'pikku app native check reports shared or refused identifiers, an unknown plugin, files drifting from the config (fix: upgrade), a lib.rs that does not call pikku::plugins, an iOS plist missing a key, and a dist with no index.html yet.' },
  { text: 'Generating the project only writes files, so it works on a machine that cannot build it. Building needs a Rust toolchain, plus the Android SDK and NDK for Android and Xcode on a Mac for iOS. In CI, build the frontend once, upload dist, and run tauri build on one runner per platform; a bundleServer app also needs the standalone deploy on each runner, because its binary is built per platform.' },
  { text: 'init writes a flat placeholder icon; replace it with tauri icon <your-icon.png>, which makes every size. Builds are unsigned and never update themselves: macOS needs right-click then Open on first launch, Windows shows SmartScreen, and a signed release needs keys held by your CI.' },
  { text: 'Pikku never builds your frontend. It runs your build script and ships what lands in dist.' },
]

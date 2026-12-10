import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'

/* Checked against the published @pikku/cli 0.12.221, @pikku/test 0.12.1, @pikku/core 0.12.166 and
   @pikku/playwright 0.12.91: the `scenario run` options, scenario-surface (which binding runs), the scenario
   service's witness comparison, and runs of the shop's commands against a local server. */


/** A scenario, from writing it to reading its result, in the order it happens. */
export const STORY: DeckItem[] = [
  { name: 'The scenario', title: 'Write the story as a person would tell it', text: 'pikkuScenario takes a title, tags and a body. In the body, scenario.when does something and scenario.then checks something, both by the name of a step, and scenario.do calls an exposed RPC. Each line says which virtual user does it. A flow of steps with nothing that checks is a build error.', snippet: 'testing-ladder', focus: ['scenario.when(', 'scenario.then(', 'scenario.do('] },
  { name: 'The steps', title: 'Say how a step is done on each surface', text: 'pikkuScenarioStep names a piece of behaviour and gives it one function per surface. default works over the API as the virtual user. browser drives a real page. The scenario only names the step, so the same story runs either way.', snippet: 'testing-step-surfaces', focus: ['default: async', 'browser: async'] },
  { name: 'The checks', title: 'A then looks everywhere it can', text: 'For given and when, one binding runs. For then, every binding the run can use is a witness: in a browser run the page is read and the API is asked, and if the two return different things the step fails.', snippet: 'testing-step-witness', focus: ['default: async', 'browser: async', 'return { name };'] },
  { name: 'The feature', title: 'Group scenarios into a feature', text: 'pikkuFeature lists scenarios by the identifier you imported, so renaming one is a compile error. A feature may also have before and after hooks, which run once around the whole group.', snippet: 'scenarioFeature', focus: ['pikkuFeature(', ['scenarios: [', '],']] },
  { name: 'The target', title: 'Name the environment it runs against', text: 'An environment in pikku.config.json says where sign-in lives and where the app is. The shop’s local one takes the API address from the dev server’s port.', snippet: 'cfg-test-environments', focus: ['signInPath', '"app"'] },
  { name: 'The data', title: 'Give the local database something to find', text: 'Scenarios use whatever is in the database. For local work, db reset wipes it, applies the migrations and loads the seed file.', snippet: 'cmd-test-db-reset' },
  { name: 'The run', title: 'Start a run from the command line', text: 'scenario run takes the environment and what to run. --spawn starts pikku dev for the run and stops it afterwards; without it, the server must already be up.', snippet: 'cmd-test-sc-api' },
  { name: 'Sign-in', title: 'Each virtual user signs in for real', text: 'The runner signs a short statement and the app’s Better Auth plugin exchanges it for an ordinary session. From then on, sessions, permissions and serialisation all apply, because every call crosses the network.', snippet: 'betterAuthConfig', focus: [['pikkuVirtualUser({', '}),']], more: { to: '/core/virtual-users', label: 'Who the virtual users are' } },
  { name: 'The result', title: 'Read what happened', text: 'Each scenario reports PASS or FAIL with its steps written out as sentences, any failure sets a non-zero exit code, and the run is recorded under .pikku/scenario-runs. A browser run keeps the video of failures; --video all keeps every one.', snippet: 'cmd-test-sc-video', main: true },
]

const SURFACE = 'surface'
const PICK = 'pick'
const TARGET = 'target'
const KEEP = 'keep'
const STEP = 'step'
const UNIT = 'unit'

const SETTINGS: DeckItem[] = [
  { group: SURFACE, name: '--run default', title: 'Over the API', text: 'The default. Steps use their default binding and no browser starts. A scenario with a step that only has a browser binding cannot run here, and the command exits non-zero naming it.', snippet: 'cmd-test-sc-api' },
  { group: SURFACE, name: '--run browser', title: 'In a real browser', text: 'Steps use their browser binding, driven by @pikku/playwright, one browser context per virtual user. A step without one falls back to default, and the run says how many steps really ran in the browser.', snippet: 'cmd-test-sc-browser' },
  { group: SURFACE, name: '--run cli', title: 'Your own command line', text: 'Steps use their cli binding where they have one and fall back to default where they do not. The runner hands a cli binding nothing extra: what it drives is the code you write in it.', snippet: 'cmd-test-sc-cli' },
  { group: SURFACE, name: '--strict', title: 'No falling back', text: 'Every step must run on the surface you asked for. A step or a check that could only run somewhere else fails the run.', snippet: 'cmd-test-sc-strict' },
  { group: PICK, name: 'scenario list', title: 'See what there is', text: 'Prints every feature with its scenarios, then the scenarios that belong to none.', snippet: 'cmd-test-sc-list' },
  { group: PICK, name: '--tags', title: 'By tag', text: 'Runs what matches any of the tags. --features takes feature export names, and --flows takes scenario names.', snippet: 'cmd-test-sc-tags' },
  { group: PICK, name: '--exclude-tags', title: 'Leave some out', text: 'Holds back scenarios with these tags. The shop holds back the ones that need an LLM or a payment provider.', snippet: 'cmd-test-sc-exclude' },
  { group: TARGET, name: '--api-url', title: 'Somewhere that exists only now', text: 'Overrides the environment’s API address for one run, such as a preview that was just deployed. --app-url does the same for the web app. A deployed target also needs VIRTUAL_USER_SIGNING_KEY.', snippet: 'cmd-test-sc-url' },
  { group: KEEP, name: '--video', title: 'Recordings', text: 'failed by default, all or off. --screenshots also writes the screenshots your steps ask the browser for.', snippet: 'cmd-test-sc-video' },
  { group: KEEP, name: '--coverage', title: 'What the run reached', text: 'Records which server functions each scenario ran and writes scenario-coverage.json under .pikku/coverage. The server must be collecting, which --spawn arranges.', snippet: 'cmd-test-sc-coverage' },
  { group: STEP, name: 'scenario.do', title: 'One RPC, no step to declare', text: 'A sentence, the RPC, its input and who calls it. The result is typed and handed to the next line.', snippet: 'scenarioSteps', focus: ['scenario.do('] },
  { group: STEP, name: 'expectEventually', title: 'Wait for something to become true', text: 'Calls the RPC again until your predicate passes or the time runs out, for work done by a queue or a workflow.', snippet: 'scenarioBasics', focus: [['scenario.expectEventually(', '// ...']] },
  { group: STEP, name: 'converse', title: 'Talk to one of your agents', text: 'An LLM plays the virtual user, talks to the agent and returns a verdict. It needs an LLM provider configured where the command runs.', snippet: 'converseSteps', focus: [['shopper.converse({', '}),']] },
  { group: STEP, name: 'postScenarioJson', title: 'Call a route that has no RPC', text: 'Posts JSON and gives back the status and the body without throwing on a 4xx or 5xx, because a refusal is the expected answer in a permissions scenario. requireScenarioEnv returns the environment the run targets, with its API address.', snippet: 'scenarioPostJson', focus: ['requireScenarioEnv(', 'postScenarioJson<'] },
  { group: STEP, name: 'pollUntil', title: 'Wait for something that is not an RPC', text: 'Tries your function again until it returns something other than undefined, or the time runs out and it gives you undefined. Over an RPC as a virtual user, expectEventually is simpler.', snippet: 'scenarioPollUntil', focus: ['pollUntil(', 'timeoutMs'] },
  { group: STEP, name: 'createCookieJar', title: 'Hold a session across plain fetches', text: 'A cookie store that replays what the server set, the way a browser would. Signing up is the classic use: a virtual user is already signed in before its first step, so sign-up is the one thing it cannot do.', snippet: 'scenarioCookieJar', focus: ['createCookieJar(', 'jar.fetch('] },
  { group: STEP, name: 'pikkuScenarioHook', title: 'Set up and tidy away', text: 'Attached as a scenario’s before or after. It runs outside the steps, so it never appears in the report as something a person did.', snippet: 'scenarioHook' },
  { group: STEP, name: 'platform and addon steps', title: 'When no person acts', text: 'pikkuPlatformScenarioStep is the app acting on itself, such as shipping an order. pikkuAddonScenarioStep is a third party, such as a payment provider confirming.', snippet: 'platformScenarioStep', focus: ['pikkuPlatformScenarioStep'] },
  { group: UNIT, name: 'func', title: 'Call the function directly', text: 'A Pikku function is a function: hand it mock services, input and a wire, and assert on what comes back. No server, but no auth, permissions or validation either.', snippet: 'co-test-direct-call', focus: ['await getBook.func('] },
]

/** The options, gathered under what each one decides. Not a sequence. */
export const SETTING_GROUPS: DeckItem[] = [
  ['Which surface', SURFACE],
  ['Which scenarios', PICK],
  ['Against what', TARGET],
  ['What is kept', KEEP],
  ['Other kinds of step', STEP],
  ['Without a server', UNIT],
].map(([title, group]) => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === group) }))

export const GOTCHAS: Gotcha[] = [
  { text: 'A scenario body may only take logger and config from its services, because it runs against a live target. Anything else is PKU673, and a flow that never asserts is PKU680. Reach the app through virtual users instead.', to: '/docs/pikku-cli/errors/pku673' },
  { text: 'Nothing resets state after a run. Scenarios run against live environments, production included, so name what you create and tidy up inside the scenario if it matters. A local server can set scenarios.reset in pikku.config.json to restore the database before each scenario. It is refused for a production environment, for a server that is not on this machine, and when no database is configured.' },
  { text: 'The surfaces are default, browser and cli, chosen with --run. There is no --api or --browser flag. A cli binding gets nothing extra from the runner: what it drives is code you write.' },
  { text: '--spawn waits for the API to be ready, not for the frontend, so a browser run can reach a web app that is not listening yet. Start pikku dev yourself for browser runs.' },
  { text: 'A deployed target needs VIRTUAL_USER_SIGNING_KEY in the environment running the command, never in pikku.config.json, and the stage holds only the public half, VIRTUAL_USER_VERIFY_KEY. With no key, scenario run refuses to start.' },
  { text: 'converse needs an LLM provider where the command runs: OPENAI_BASE_URL and OPENAI_API_KEY, or LITELLM_PROXY_URL and LITELLM_API_KEY.' },
  { text: '--coverage writes its report under .pikku/coverage, not a coverage folder in the project root.' },
]

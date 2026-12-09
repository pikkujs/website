import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'

/* Checked against the published @pikku/cli 0.12.221 and @pikku/core 0.12.166: the `virtual-user` commands,
   run-virtual-user, the dispositions, the catalogue, executeVirtualUserRun and the schedule store. The shop's
   commands were run locally with a stand-in for the LLM. */


/** One run from the command line, in the order it happens. */
export const STORY: DeckItem[] = [
  { name: 'The person', title: 'Declare who uses your app', text: 'defineVirtualUsers is called once. Susan buys for a café, is careless and wants the weekly order done in five minutes. Scenarios sign in as these same people.', snippet: 'defineVirtualUsers', focus: [['shopper: {', 'account: {}']] },
  { name: 'The door', title: 'Let them sign in', text: 'The Better Auth plugin exchanges a short signed statement for an ordinary session. There is no password. pikku dev sets up the key pair; a deployed stage has to be given one and has to opt in.', snippet: 'betterAuthConfig', focus: [['pikkuVirtualUser({', '}),']], more: { to: '/docs/middleware/better-auth#virtual-users-synthetic-test-users', label: 'Setting up sign-in' } },
  { name: 'The check', title: 'Try a call as one of them', text: 'virtual-user rpc signs in and calls one RPC. If it fails it says why: not declared, a stale server, a failed sign-in or a missing permission.', snippet: 'cmd-test-vu-rpc' },
  { name: 'The API they see', title: 'Your exposed functions are the menu', text: 'The run is offered the functions with expose: true that their roles allow, as names, inputs, outputs and descriptions. Nothing is written for the virtual user, and a function it has not read the schema of cannot be called.', snippet: 'co-func-expose', focus: ['expose: true'] },
  { name: 'The run', title: 'Turn one loose', text: 'Name an environment and a person. It needs a model, and a provider in OPENAI_BASE_URL and OPENAI_API_KEY, or the LiteLLM pair. Before the first step it compares their roles with what the stage reports; the shop reports none, so its command skips that check.', snippet: 'cmd-test-vu-run' },
  { name: 'The turns', title: 'One action at a time', text: 'Their goals, plus any you pass, are what they want. The engine decides which one they are on, and when they get distracted, come back or give up. The model decides the next action within it: read a schema, call, talk to an agent, upload a file, finish or admit being stuck.', snippet: 'testing-virtual-user-dials', focus: ['goals:', 'disposition:'] },
  { name: 'The report', title: 'Read what it hit', text: 'You get what they tried and every finding: a server error, a request that failed outright, or a success on something their roles do not allow. Findings set a non-zero exit code. --seed repeats the same schedule and --out writes every step to a file.', snippet: 'cmd-test-vu-run', main: true },
]

const WHO = 'who'
const RUN = 'run'
const APP = 'app'

const SETTINGS: DeckItem[] = [
  { group: WHO, name: 'virtual-user list', title: 'Who is declared', text: 'Each person, their address, roles, disposition and goals, without running anything.', snippet: 'cmd-test-vu-list' },
  { group: WHO, name: 'emailDomain', title: 'Addresses are derived', text: 'Nobody writes an email address down: it is the person’s id at this domain.', snippet: 'cfg-test-email-domain' },
  { group: WHO, name: 'disposition and tuning', title: 'How they behave', text: 'realistic is the default: goal-directed, with plausible values. careless repeats calls, gets distracted and uses odd but legal values. newcomer starts with empty memory. stale works from ids remembered from an earlier run, some of which no longer resolve. auditor reads one fact from every endpoint that claims to know it and compares, and the engine refuses anything but reads. adversarial probes authorization and tenancy, and a success on something it should not reach is the finding. accountable does the job for real, with no oracle and no rollback, every call attributed to the person in the audit log. tuning moves single dials, and its instructions are added to the profile’s, never swapped in.', snippet: 'testing-virtual-user-dials', focus: ['disposition:', 'tuning:'] },
  { group: WHO, name: 'environments and runnable', title: 'Where they may go', text: 'environments lists where a person may run. Left out, it means every one not marked production. runnable: false is somebody scenarios act upon, such as the account an admin bans.', snippet: 'testing-virtual-user-dials', focus: ['environments:', 'runnable:'] },
  { group: WHO, name: 'virtual-user sync', title: 'Accounts on a stage', text: 'Reports who a deployment of that environment will provision, and with which roles. The deployment does the provisioning, not this command.', snippet: 'cmd-test-vu-sync' },
  { group: RUN, name: '--disposition', title: 'Behave differently this once', text: 'Overrides the declared disposition for one run, and drops that person’s tuning with it.', snippet: 'cmd-test-vu-disposition' },
  { group: RUN, name: '--goals and budgets', title: 'Say what to try, and when to stop', text: '--goals adds goals in your own words. --steps (40 if unset), --mutations and --duration each end the run.', snippet: 'cmd-test-vu-budget' },
  { group: APP, name: 'scaffold.virtualUser', title: 'Generate the RPCs', text: 'Adds RPCs to start runs, read them and schedule them, each behind its own scope.', snippet: 'cfg-test-scaffold' },
  { group: APP, name: 'virtualUserRunStore', title: 'Give runs somewhere to be recorded', text: 'Starting a run throws, naming the store, until one is set up. @pikku/kysely ships KyselyVirtualUserRunStore, and KyselyVirtualUserScheduleStore for the schedules, or implement the interface yourself. The record is the run’s only trace, because a run explores rather than replays.' },
  { group: APP, name: 'what a run needs', title: 'The services behind a run', text: 'It signs in through your auth service, which must be Better Auth with the pikkuVirtualUser plugin, so it needs no signing key. It also reads the catalogue from metaService and thinks through agentRunner, the one your agents use. VIRTUAL_USER_API_URL, the address it signs in at, and VIRTUAL_USER_MODEL are read through the variables service, and SCENARIO_RPC_PATH only if RPC is not at /rpc.' },
  { group: APP, name: 'runVirtualUser', title: 'Start a run from your app', text: 'Returns a run id at once; the work carries on behind it. It needs the virtualUser:run scope, which the shop’s admin has. The server needs a model in VIRTUAL_USER_MODEL.', snippet: 'cmd-test-vu-start' },
  { group: APP, name: 'listVirtualUserRuns', title: 'Read the runs back', text: 'Status, findings, what they tried and the token count. Reading is a separate scope, because an adversarial run’s findings are working exploits.', snippet: 'cmd-test-vu-runs' },
  { group: APP, name: 'setVirtualUserSchedule', title: 'Keep them coming back', text: 'One row per person. It is off until you enable it, and the gap to the next run is drawn between your two intervals, by default 6 to 24 hours.', snippet: 'cmd-test-vu-schedule' },
  { group: APP, name: 'tickVirtualUserSchedules', title: 'Wire the clock yourself', text: 'Nothing runs a schedule until you wire this, so generating code never starts spending your model budget.', snippet: 'testing-virtual-user-tick', focus: ['schedule:', 'func:', 'middleware:'] },
]

/** The options, gathered under what each one decides. Not a sequence. */
export const SETTING_GROUPS: DeckItem[] = [
  ['Who they are', WHO],
  ['One run', RUN],
  ['From inside your app', APP],
].map(([title, group]) => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === group) }))

export const GOTCHAS: Gotcha[] = [
  { text: 'accountable is the only disposition allowed against a production environment. The check is made when the declaration is read, at sign-in and for every command-line run, including one that overrides the disposition. Runs started from inside the app, and scheduled ones, are refused on production whatever the disposition. An environment that cannot be resolved counts as production.' },
  { text: 'A seed repeats the schedule of intents, not what the model chooses on each turn, so two runs with one seed can still differ.' },
  { text: 'pikku virtual-user run reports server errors, transport errors and unexpected successes. schema-violation needs a validateOutput function and custom needs a classify one, so only your own call to runVirtualUser can report them.' },
  { text: 'Runs started from inside the app pass no scopes, tuning or fixtures to the engine. They are offered the whole exposed catalogue and never report an unexpected success.' },
  { text: 'A virtual user that signs in with a provider account can be declared but not run, since a consent screen needs a person.' },
  { text: 'A restart in the middle of a run leaves its record at running with nothing to finish it. A run older than its budget that still says running is dead.' },
  { text: 'Scenarios do not feed a virtual user its goals, and pikku virtual-user run passes no memory in, so a stale run from the command line starts with none.' },
]

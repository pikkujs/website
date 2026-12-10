import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const SESSIONS = { to: '/core/security', label: 'Read more about auth and sessions' }
const SCOPES = { to: '/core/security', label: 'Read more about scopes and roles' }

/** One workflow run, in the order @pikku/core does it (wirings/workflow/pikku-workflow-service.ts and friends). */
export const RUN: DeckItem[] = [
  { name: 'Declare', gist: 'A function made of steps', title: 'A workflow is a function', text: 'Write it with pikkuWorkflowFunc and await one step after another, as checkout does with its four. The CLI finds it and registers it, so there is no wiring call.', snippet: 'checkoutWorkflow', anchor: 'basics' },
  { name: 'Start', gist: 'You get a run id back', title: 'Starting it gives you a run id', text: 'Start it from any function and you get back a run id. In the shop, a signed-in POST to /checkout does exactly that. The workflow’s own auth, scopes and permissions are checked when it starts, and the user who started it becomes the run’s owner.', snippet: 'workflowHTTPWiring', more: SESSIONS },
  { name: 'Record', gist: 'Written down before it runs', title: 'The run is stored before anything happens', text: 'A run is created in your workflow store with its input and status. With no queue service, it goes start to finish in the calling process. With one, an orchestrator job picks it up.', snippet: 'api-workflow', focus: ['startWorkflow'] },
  { name: 'Steps', gist: 'Each step is one of your functions', title: 'Steps are your functions', text: 'workflow.do names a step and the function that performs it: Validate basket runs validateBasket, an ordinary function. The step runs as the user who started the run, so a function that needs a session still works. Naming another workflow starts a child run.', snippet: 'workflowSteps' },
  { name: 'Inline steps', gist: 'Or a few lines of your own', title: 'Or a closure, stored all the same', text: 'Pass a function instead of a name for small steps such as a call to an outside API. Its result is stored like any other step.', snippet: 'wa-wf-inline-step-example' },
  { name: 'Replay', gist: 'Done steps are never redone', title: 'Finished steps are not run again', text: 'Each result is stored under the step’s name. When a run picks up again, the body replays from the top and finished steps hand back their stored result. Keep step names stable and in order.', snippet: 'wa-wf-replay', main: true },
  { name: 'Retries', gist: 'Five retries unless you say otherwise', title: 'Failed steps are retried', text: 'A failed step is retried 5 times by default. Set retries and retryDelay on the step to change that. Every attempt shares one invocation id, which you can use to avoid doing the work twice.', snippet: 'wa-wf-rpc-step-example' },
  { name: 'Queued steps', gist: 'Opt in, per function', title: 'Heavy steps get their own worker', text: 'Steps run inside the orchestrator unless their function sets workflowQueued. Then the step goes onto a queue of its own. Without a queue service, that step throws rather than quietly running inline.', snippet: 'co-workflow-queued', focus: ['workflowQueued'] },
  { name: 'Sleep', gist: 'Wait minutes or days', title: 'It can wait', text: 'workflow.sleep pauses the run for a duration written as a string, such as 5s, 10min, 1hour, 2days or 1week: whole numbers and no spaces. With a queue and a scheduler service, the run is parked and woken later, so it survives a restart. In an inline run it waits in the process.', snippet: 'workflowBranching' },
  { name: 'Approval', gist: 'A person answers', title: 'It can wait for a person', text: 'workflow.approval stops the run until someone records a decision. You choose who may answer: anyone, the owner, or anyone but the owner, optionally with a scope. With an expiry, the gate returns expired instead of waiting for ever.', more: SCOPES, snippet: 'ft-wf-approval', focus: ['workflow.approval', 'expiry'] },
  { name: 'Undo', gist: 'Failure rolls back in reverse', title: 'On failure, it undoes what it did', text: 'Give a function a compensate and a failed run unwinds. Each undo runs in reverse order as a stored step of its own, so a refund never fires twice. A milestone marks where the unwind stops.', snippet: 'co-workflow-compensate', focus: ['compensate:'] },
  { name: 'Cancel', gist: 'Stop on purpose', title: 'It can stop itself', text: 'Throw a WorkflowCancelledException from the body, or cancel the run from outside, and it ends as cancelled.', snippet: 'wa-wf-cancellation' },
  { name: 'Recover', gist: 'A dead process is not the end', title: 'A crash does not lose the run', text: 'A lease lets only one process drive a run at a time. pikku dev and pikku serve sweep for runs that stalled and steps whose job was lost, and start them again. Runs keep the version of the code they began with.', snippet: 'ft-wf-recovery', focus: ['recovery:'] },
  { name: 'Watch', gist: 'Status, history, stream', title: 'And you can see where it is', text: 'Read a run’s status and every attempt of every step, or stream its progress. Through the generated routes, only the run’s owner can read it.', snippet: 'wa-wf-get-run' },
  { name: 'Graph', gist: 'The same engine, drawn as nodes', title: 'Or describe it as a graph', text: 'pikkuWorkflowGraph declares nodes and the edges between them, passing one node’s output to the next. It runs on the same engine, store and retries.', snippet: 'wa-graph-basic' },
]

const WF = 'the workflow'
const STEP = 'each step'
const FN = 'on the step’s function'
const GATE = 'approval gates'
const NODE = 'graph nodes'
const RUNS = 'where it runs'

/** Settings on the workflow, its steps, approval gates, graph nodes and the services it runs on. */
export const PROPERTIES: DeckItem[] = [
  { group: WF, name: 'input / output', title: 'Shape what goes in and out', text: 'Schemas for the workflow’s input and result, checked like any function’s.', snippet: 'ft-wf-settings', focus: ['input:', 'output:'] },
  { group: WF, name: 'expose', title: 'Let the generated routes reach it', text: 'Only an exposed workflow can be started, run, checked or approved through the generated workflow routes. Others answer 404.', snippet: 'checkoutWorkflow' },
  { group: WF, name: 'auth / scopes / permissions', title: 'Decide who may start it', text: 'Checked when the run starts, as for any function. Only auth: false allows anonymous starts.', more: SESSIONS, snippet: 'ft-wf-settings', focus: ['auth:', 'scopes:', 'permissions:'] },
  { group: WF, name: 'description / tags', title: 'Describe it, choose its build', text: 'Words for readers and tools, and tags that pick which builds include it.', snippet: 'ft-wf-settings', focus: ['title:', 'description:', 'tags:'] },
  { group: STEP, name: 'retries', title: 'How often to try again', text: 'Retries after the first failure, 5 by default. retries: 0 means exactly once.', snippet: 'wa-wf-rpc-step-example' },
  { group: STEP, name: 'retryDelay', title: 'How long to wait between tries', text: 'A fixed wait such as 5s. Queued steps back off exponentially when it is left out.', snippet: 'ft-wf-settings', focus: ['retryDelay'] },
  { group: STEP, name: 'compensate: false', title: 'Leave this step out of an unwind', text: 'Skips the function’s undo for this one call.', snippet: 'ft-wf-compensate-off', focus: ['compensate: false'] },
  { group: FN, name: 'workflowQueued', title: 'Run this step on its own queue', text: 'Steps using this function go through a queue instead of running in the orchestrator. Without a queue service, the step throws.', snippet: 'co-workflow-queued', focus: ['workflowQueued'] },
  { group: FN, name: 'compensate', title: 'How to undo it', text: 'Receives the function’s own input and the outcome it is undoing. Only the workflow engine runs it, as a stored step.', snippet: 'co-workflow-compensate', focus: ['compensate:'] },
  { group: GATE, name: 'schema', title: 'Check the answer', text: 'The decision is validated against it. A bad answer leaves the gate closed.', snippet: 'ft-wf-approval', focus: ['schema:'] },
  { group: GATE, name: 'approvers / approverScope', title: 'Say who may answer', text: 'any, owner, or not-initiator for a second pair of eyes, optionally with a scope the decider must hold.', more: SCOPES, snippet: 'ft-wf-approval', focus: ['approvers', 'approverScope'] },
  { group: GATE, name: 'expiry', title: 'Stop waiting', text: 'After this long the gate returns expired. The deadline is stored, so a lost timer cannot change the answer.', snippet: 'ft-wf-approval', focus: ['expiry'] },
  { group: NODE, name: 'next / input', title: 'Edges and data', text: 'next names the following node, several nodes, or branches. input builds a node’s input from earlier outputs.', snippet: 'wa-graph-basic' },
  { group: NODE, name: 'nodes', title: 'What each node runs', text: 'nodes maps a node id to a function name. The name can be an RPC function, a registered workflow, which starts a child run whose output is the node’s result, or an agent, which runs with the standard agent input of message, threadId and resourceId and returns its declared output. The generated pikkuWorkflowGraph type-checks all three kinds of name.', snippet: 'wa-graph-agent-node' },
  { group: NODE, name: 'ref()', title: 'Pass one node’s output to the next', text: 'Inside a node’s input, ref(\'trigger\', \'basketId\') reads the workflow’s own input and ref(\'validate\', \'totalCents\') reads another node’s output. The CLI generates types, so node ids and output fields autocomplete. On an agent node ref() resolves the keys of the agent’s output schema.', snippet: 'wa-graph-basic' },
  { group: NODE, name: 'sequential · parallel', title: 'One after another, or together', text: 'A node’s next names the node that follows. Name several and they run concurrently.', snippet: 'wa-graph-parallel' },
  { group: NODE, name: 'graph.branch', title: 'Choose a path', text: 'Make next an object whose keys are branch names and whose values are nodes. The node’s function calls graph.branch with a key, and only that path runs.', snippet: 'wa-graph-branch-fn' },
  { group: NODE, name: 'graph.setState · getState', title: 'Keep state across the run', text: 'A node’s function receives a graph object on its wire, beside rpc and http. It holds runId, graphName and nodeId, branch to pick a path, and setState and getState to store and read values for the run.', snippet: 'wa-graph-state' },
  { group: NODE, name: 'forEach / mode', title: 'Once per item', text: 'Runs a node once for each element of an earlier array, in parallel or one after another.', snippet: 'ft-wf-foreach', focus: ['forEach:', 'mode:'] },
  { group: RUNS, name: 'workflowService', title: 'Where runs are stored', text: 'Postgres, MySQL or SQLite through Kysely, Redis, MongoDB, or a Cloudflare Durable Object. The in-memory store suits tests and loses runs on restart.', snippet: 'api-workflow' },
  { group: RUNS, name: 'bun add', title: 'The packages for a store', text: '@pikku/kysely-postgres with @pikku/queue-pg-boss for Postgres, or @pikku/redis with @pikku/queue-bullmq for Redis. Each persistent store takes the lease service, so create it first and register the same instance as leaseService.', snippet: 'cmd-wf-stores' },
  { group: RUNS, name: 'getRun · getRunHistory', title: 'Read a run from your own code', text: 'getRun returns the run and its status, and getRunHistory every attempt of every step, in order. To wait for the end, poll getRun until the status is completed, failed, cancelled, compensated or compensation_failed.', snippet: 'wa-wf-poll' },
  { group: RUNS, name: 'leaseService', title: 'One driver per run', text: 'Makes sure only one process drives a run at a time.', snippet: 'api-lease' },
  { group: RUNS, name: 'queueService', title: 'Turn on queued runs', text: 'With a queue such as BullMQ, pg-boss or NATS in your services, runs are driven by orchestrator jobs. Without one, they run inline in the caller.', snippet: 'api-queue', focus: ['add<'] },
  { group: RUNS, name: 'queueStrategy', title: 'One queue per workflow, or shared', text: 'One queue per workflow by default, so a slow workflow cannot block the others. Shared groups put them on shared queues with a concurrency cap. The workflow service is set up in the host’s platform services module.', snippet: 'ft-wf-store', focus: ['queueStrategy', 'queueConcurrency'] },
  { group: RUNS, name: 'recovery', title: 'Sweep up after a crash', text: 'On by default under pikku dev and pikku serve. It re-drives runs idle for 30 seconds and steps whose job went missing.', snippet: 'ft-wf-recovery', focus: ['recovery:'] },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(PROPERTIES, [
  [WF, 'The workflow'],
  [STEP, 'Each step'],
  [FN, 'On the step’s function'],
  [GATE, 'Approval gates'],
  [NODE, 'Graph nodes'],
  [RUNS, 'Where it runs'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'The in-memory workflow store runs everything in one process and loses its runs on a restart. Use it for tests and single-process tools.' },
  { text: 'A sleep only survives a restart when you have a queue service and a scheduler service. Otherwise it waits inside the process.' },
  { text: 'A step whose function sets workflowQueued throws if there is no queue service.' },
  { text: 'workflowRetries and workflowTimeout on a function are not read by the workflow engine. Set retries on the step.' },
  { text: 'Renaming or inserting steps while runs are in flight breaks their replay. Add new steps after the ones that already ran.' },
  { text: 'Each workflow gets its own orchestrator queue by default, named wf-orchestrator- and the workflow’s name in kebab case. When a dedicated queue was not generated for it, it falls back to the shared pikku-workflow-orchestrator.' },
  { text: 'Start a production worker in this order: create the queue backend and its factory, then the lease service, then the workflow service over it, whose init creates its tables, then the singleton services, then register the queues, which takes its logger from those services, and last start the scheduler and the trigger service.', to: '/wires/queue' },
  { text: 'Only one process may drive a run at a time, through the lease service every persistent workflow service takes as { leaseService }. Use RedisLeaseService with Redis, PgKyselyLeaseService with Postgres, MySQLKyselyLeaseService with MySQL and KyselyLeaseService with SQLite. @pikku/mongodb ships none, so pair MongoDB with one of the others. InMemoryLeaseService suits a single process only. Register the same instance as leaseService in your services.' },
  { text: 'On the SQL stores a lease is judged on the database’s clock, not the asking worker’s, so a worker with a fast clock cannot take a run another still holds.' },
  { text: 'A run’s status is running, suspended, completed, failed, cancelled, compensating, compensated or compensation_failed. A step’s is pending, running, scheduled, succeeded, failed or suspended. A check for only a few of them will miss some.' },
]

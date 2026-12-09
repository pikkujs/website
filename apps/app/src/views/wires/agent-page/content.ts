import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const SESSIONS = { to: '/core/security', label: 'Read more about auth and sessions' }
const PERMISSIONS = { to: '/core/security', label: 'Read more about permissions' }
const SCOPES = { to: '/core/scopes', label: 'Read more about scopes and roles' }

/** One agent run, in the order @pikku/core does it (agent-runner.ts runAgent, agent-prepare.ts, agent-stream.ts). */
export const RUN: DeckItem[] = [
  { name: 'Message', gist: 'A message, a thread, an owner', title: 'A run starts with a message', text: 'A run gets a message, a thread id and a resource id, plus optional attachments and context. The shop assistant is wired to POST /agents/shop like any function, behind sign-in. You can also call an agent from your own code, and the generated agent routes only answer agents marked expose.', snippet: 'aiAgentInvoke' },
  { name: 'Caller check', gist: 'auth, scopes, permissions', title: 'The caller is checked first', text: 'The agent has its own auth, scopes and permissions, checked before anything else. Unless auth is false, a call with no session is refused. Every listed scope must be held, and passing any one permission is enough.', more: SESSIONS, snippet: 'ft-agent-settings', focus: ['auth:', 'scopes:', 'permissions:'] },
  { name: 'Thread and memory', gist: 'Yours, and remembered', title: 'The thread is the caller’s, and it remembers', text: 'Threads are filed under the signed-in user, or the organisation, so a client cannot reach someone else’s. The last messages on the thread are loaded (the shop assistant asks for 20, also the default), plus working memory if you turned it on. The history is trimmed to fit a token budget.', snippet: 'wb-agent-basic' },
  { name: 'Tools', gist: 'Your functions, as they are', title: 'Your functions become tools', text: 'The shop assistant gets six: listCategories, listItems, getItem and three basket functions. Each is offered under its own description and input schema. A tool guarded by a session-only check this caller fails is left out, so the model never sees it. Other agents and workflows can be offered as tools too.', more: PERMISSIONS, snippet: 'aiAgent' },
  { name: 'Prompt and model', gist: 'role, personality, goal', title: 'The prompt and model are set', text: 'role, personality and goal are joined into the system prompt, and any request context goes after them. The model is a provider/model name or an alias from your config. Agent middleware can still rewrite the messages before the model sees them.', snippet: 'wb-agent-model' },
  { name: 'Model step', gist: 'Up to maxSteps turns', title: 'The model takes a step', text: 'The model answers or asks for tools, one step at a time, up to maxSteps, which is 10 by default and 10 for the shop assistant. When a step asks for no tools, the run is done.', snippet: 'aiAgent' },
  { name: 'Tool calls', gist: 'Same pipeline, same session', title: 'Tools run as ordinary function calls', text: 'Each tool call goes through the normal function pipeline under the caller’s session: auth, scopes, validation, permissions and middleware. Hooks before and after each tool call can change the arguments or the result.', snippet: 'co-permission-on-func', main: true, more: PERMISSIONS },
  { name: 'Approval', gist: 'approvalRequired pauses', title: 'Some calls wait for a person', text: 'A function marked approvalRequired, such as the shop’s refundOrder, is not run. The run pauses with the pending calls listed, with a readable sentence if you wrote one. Only the run’s owner can approve or deny. A denied call is reported to the model, and an unanswered one expires after 10 minutes by default.', snippet: 'approvalDescription' },
  { name: 'Credentials', gist: 'Missing? It asks', title: 'A missing credential pauses the run', text: 'If a tool needs a credential the user has not connected, the run pauses and the client is sent a request with a link to connect it.', snippet: 'wa-cred-agent', more: { to: '/core/secrets', label: 'Read more about credentials' } },
  { name: 'Sub-agents', gist: 'Delegate or supervise', title: 'Agents can hand work to agents', text: 'A sub-agent is offered as a tool. In delegate mode its reply goes straight to the user. In supervise mode it does not, and the parent answers. It runs under the same caller’s session.', snippet: 'wb-agent-multi' },
  { name: 'Streaming', gist: 'Tokens and tool calls, live', title: 'Or watch it happen', text: 'A streamed run sends text, reasoning, tool calls, approvals and usage as AG-UI events while it works. It can be interrupted: tools already running finish, a read-only tool’s result is dropped and any other result is kept for the next turn.', snippet: 'aiAgentStream' },
  { name: 'Finish', gist: 'Checked, saved, completed', title: 'The answer is checked and saved', text: 'With an output schema, the answer is validated against it. Then the thread and working memory are saved and the run is marked completed.', snippet: 'ft-agent-settings', focus: ['output:', 'memory:'] },
  { name: 'Scoring', gist: 'Graded after it answers', title: 'Then the run is graded', text: 'Scorers listed on the agent grade a sample of finished runs from a queue, so grading never slows or fails the run. The shop assistant’s first one is plain code: a price in the answer must have come from a catalogue tool.', snippet: 'agentScorer', anchor: 'scoring', more: { to: '/core/scorers', label: 'Read more about scorers and judges' } },
]

const WHAT = 'what it is'
const MODEL = 'how it thinks'
const USES = 'what it can use'
const MEM = 'what it remembers'
const WHO = 'who may run it'
const HOOKS = 'hooks'
const TOOLSIDE = 'on your functions'
const AFTER = 'grading and builds'
const TALK = 'talking to it'

/** Fields on pikkuAgent (CoreAgent), plus the settings on functions that agents read. */
export const PROPERTIES: DeckItem[] = [
  { group: WHAT, name: 'name', title: 'Name it', text: 'Unique in the project. It is how the agent is called and how its runs are grouped.', snippet: 'ft-agent-settings', focus: ['name:'] },
  { group: WHAT, name: 'description', title: 'Say what it is for', text: 'Another agent deciding whether to hand work to this one reads it.', snippet: 'ft-agent-settings', focus: ['description:'] },
  { group: WHAT, name: 'role / personality / goal', title: 'Write the prompt in three parts', text: 'Joined in that order into the system prompt. Only goal is required.', snippet: 'ea-agent-model' },
  { group: WHAT, name: 'input / output', title: 'Shape what goes in and out', text: 'Schemas that are also the types. With output, the answer is validated JSON rather than free text.', snippet: 'ft-agent-settings', focus: ['output:'] },
  { group: MODEL, name: 'model', title: 'Pick a model', text: 'provider/model, or an alias from the models table in pikku.config.json. A request can override it.', snippet: 'wb-agent-model' },
  { group: MODEL, name: 'temperature', title: 'Set how much it varies', text: 'Lower is more repeatable. A request can override it.', snippet: 'ft-agent-settings', focus: ['temperature'] },
  { group: MODEL, name: 'maxSteps', title: 'Cap the turns', text: 'How many model steps one run may take, 10 by default. The guard against a loop that never ends.', snippet: 'ft-agent-settings', focus: ['maxSteps'] },
  { group: MODEL, name: 'toolChoice', title: 'Must it use a tool?', text: 'auto (the default), required or none.', snippet: 'ft-agent-settings', focus: ['toolChoice'] },
  { group: MODEL, name: 'providerOptions', title: 'Pass vendor settings through', text: 'Per-provider settings handed over untouched, such as Anthropic thinking.', snippet: 'ea-agent-provider-options' },
  { group: USES, name: 'tools', title: 'Give it functions', text: 'Your own functions, or functions from an addon by reference.', snippet: 'ea-agent-addon-tool' },
  { group: USES, name: 'agents', title: 'Give it other agents', text: 'Other agents it can hand work to, each offered as a tool.', snippet: 'wb-agent-multi' },
  { group: USES, name: 'agentMode', title: 'Delegate or supervise', text: 'delegate lets the sub-agent answer the user. supervise keeps this agent answering.', snippet: 'ft-agent-modes', focus: ['agentMode'] },
  { group: USES, name: 'workflows', title: 'Let it start workflows', text: 'For work too long for one run. Each workflow is offered as a tool.', snippet: 'ft-agent-modes', focus: ['workflows:'] },
  { group: MEM, name: 'memory.lastMessages', title: 'Recent history', text: 'How many recent messages are loaded from the thread, 20 by default.', snippet: 'wb-agent-basic' },
  { group: MEM, name: 'memory.workingMemory', title: 'Notes it keeps', text: 'A schema for structured state the agent updates as the conversation goes on, kept per thread. It sees its current notes in the prompt and answers with a partial update in <working_memory> tags. Objects merge key by key, arrays are replaced, and a field set to null is deleted.', snippet: 'ft-agent-settings', focus: ['workingMemory'] },
  { group: MEM, name: 'sessionScope', title: 'Whose threads', text: 'user (the default) or org. With org, everyone in the organisation shares the threads.', snippet: 'ft-agent-settings', focus: ['sessionScope'] },
  { group: WHO, name: 'auth', title: 'Require a signed-in user', text: 'On unless set to false. Scopes and permissions are checked either way.', more: SESSIONS, snippet: 'ft-agent-settings', focus: ['auth:'] },
  { group: WHO, name: 'scopes', title: 'Demand scopes', text: 'All listed scopes must be on the session, checked before permissions.', more: SCOPES, snippet: 'ft-agent-settings', focus: ['scopes:'] },
  { group: WHO, name: 'permissions', title: 'Check the caller', text: 'Run before the agent starts. Passing any one is enough.', more: PERMISSIONS, snippet: 'ft-agent-settings', focus: ['permissions:'] },
  { group: WHO, name: 'expose', title: 'Reachable from outside', text: 'Opens the generated agent routes. Without it they answer 404, and your own code can still call it.', snippet: 'ft-agent-settings', focus: ['expose:'] },
  { group: WHO, name: 'approvalTtlMs', title: 'How long a pause lasts', text: 'How long a paused run waits for an answer, 10 minutes by default.', snippet: 'ft-agent-settings', focus: ['approvalTtlMs'] },
  { group: HOOKS, name: 'agentMiddleware', title: 'Hook into steps and tool calls', text: 'Seven hooks: modifyInput, modifyOutputStream, modifyOutput, beforeToolCall, afterToolCall, afterStep and onError. Voice input and output are built this way.', snippet: 'agentMiddleware' },
  { group: HOOKS, name: 'middleware', title: 'Wrap the whole run', text: 'Ordinary Pikku middleware around the run.', snippet: 'ft-agent-settings', focus: ['middleware:'] },
  { group: TOOLSIDE, name: 'approvalRequired', title: 'Ask a person first', text: 'Under the default approval policy, a call to this function pauses the run until someone answers.', snippet: 'approvalDescription' },
  { group: TOOLSIDE, name: 'approvalDescription', title: 'Say what is being approved', text: 'Builds a readable sentence from the pending call’s input for the person deciding.', snippet: 'approvalDescription', focus: ['pikkuApprovalDescription', 'approvalDescription:'] },
  { group: TOOLSIDE, name: 'readonly', title: 'Promise it only reads', text: 'If a run is interrupted mid-call, the result of a read-only call is dropped rather than reported. It does not skip approval.', snippet: 'eb-exposed-public-on-purpose' },
  { group: AFTER, name: 'scorers', title: 'Grade live runs', text: 'The scorers and judges that grade this agent. Each one’s sampleRate decides how many runs it grades.', snippet: 'agentJudge' },
  { group: AFTER, name: 'tags', title: 'Choose what goes in a build', text: 'Used to filter builds. No effect at runtime.', snippet: 'ft-agent-settings', focus: ['tags:'] },
  { group: TALK, name: 'agentStream', title: 'Stream the answer', text: 'A ready-made function that runs an agent and sends its events as they happen, instead of making the caller wait. It is typed against your agent names, so a typo is a compile error. Leave the name out and the client picks the agent with agentName in its input.', snippet: 'aiAgentStream' },
  { group: TALK, name: 'approval mode', title: 'Which calls ask first', text: 'Passed as requiresToolApproval when streaming. explicit, the default, pauses only for functions marked approvalRequired, all pauses for every tool call, and false never pauses. A paused run emits an approval-request event with the run id, and the client answers through rpc.agent.resume.' },
  { group: TALK, name: 'agentResume · agentApprove', title: 'Answer a paused run', text: 'Two ready-made functions to wire to your approvers’ transport. agentResume answers one pending call with the run id, the tool call id and approved. agentApprove(agentName) answers every pending call of a run at once, for a step that asked for several things. Both need a session, so they sit behind your normal auth.', snippet: 'aiAgentApprove' },
  { group: TALK, name: 'stream events', title: 'What a client receives', text: 'step-start, text-delta, reasoning-delta, tool-call, tool-result, agent-call, agent-result, approval-request, credential-request, usage, error and audio-delta, among others. Events from a sub-agent carry its agent name and session so a client can tell who said what.' },
  { group: TALK, name: 'voiceInput · voiceOutput', title: 'Make it a voice assistant', text: 'Two agent middlewares from @pikku/core/agent. voiceInput transcribes audio attachments, with language, model and allowedAudioHosts. voiceOutput turns finished sentences into audio events, with model, voice, format, instructions, speed, language, speakableScripts and always. voiceOutput speaks only what was spoken to, so a typed turn costs no speech; always: true speaks every reply. speakableScripts names the scripts your model can pronounce, and text in any other is left unspoken and reported once as a voice-unsupported event. Neither needs a service of its own: they use the runner’s transcribe and generateSpeech, and do nothing if it has none.', snippet: 'wb-agent-voice' },
  { group: TALK, name: '@pikku/assistant-ui', title: 'A chat for it in React', text: 'PikkuAgentChat is a drop-in chat. Give it api, agentName, threadId and resourceId. For your own layout, usePikkuAgentRuntime takes those and also credentials, headers, a model or temperature override, initialMessages and onFinish, and returns a runtime for assistant-ui. usePikkuApproval lists the pending approvals and credential requests, and handleApproval answers one.' },
  { group: TALK, name: 'a graph node', title: 'Use it as a workflow step', text: 'A graph workflow node can name an agent as it would a function. It runs the agent with the standard input, message, threadId and resourceId, and its result is the agent’s output, so give the agent an output schema when later nodes read its fields.', snippet: 'wa-graph-agent-node', more: { to: '/wires/workflow', label: 'Read more about workflows' } },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(PROPERTIES, [
  [WHAT, 'What it is'],
  [MODEL, 'How it thinks'],
  [USES, 'What it can use'],
  [MEM, 'What it remembers'],
  [WHO, 'Who may run it'],
  [HOOKS, 'Hooks'],
  [TOOLSIDE, 'On your functions'],
  [AFTER, 'Grading and builds'],
  [TALK, 'Talking to it'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'owners on AgentRunService.listThreads is an authorization constraint, not a filter. resourceId is an optional exact match, and leaving it off returns everything. owners restricts the result to threads owned by one of the given session principals, so a thread matches when its resourceId is the principal or starts with the principal and a colon. An empty array matches nothing. Anything that exposes threads over the wire must work owners out from the session, never from input.' },
  { text: 'An agent needs four services under their own keys: agentRunner for the model calls, agentStorage for threads, messages and working memory, agentRunState for the run lifecycle and the tool approvals waiting for a person, and agentRunService for read-only run and thread queries. The Kysely storage services implement run state as well, so one instance serves both keys, and InMemoryAgentRunStateService is there for development.', to: '/core/built-in-services' },
  { text: 'A run keeps one score row per scorer, and a scorer can grade the same run more than once, because a retried job appends rather than replaces, so a re-grade never overwrites the grade that was acted on.', to: '/core/scorers' },
  { text: 'The model runner is VercelAgentRunner from @pikku/ai-vercel. Give it a map of your AI SDK providers, such as openai and anthropic, and name models as provider/model. Anything the AI SDK supports works.' },
  { text: 'Only the number of recent messages is configurable. The token budget that trims the history is fixed, and there is no vector search over older conversations: recall is the recent messages plus working memory.' },
  { text: 'Live scoring needs a queue service. Without one, runs are not graded and a warning is logged. A paused run waits 10 minutes for an answer by default, and the wait cannot be switched off.' },
  { text: 'The voice middlewares read transcribe and generateSpeech off the runner rather than taking services of their own, so a runner without them makes them no-ops. A runner can also offer withApiKey, to bill per tenant or per user, and leaves it undefined when it cannot.' },
]

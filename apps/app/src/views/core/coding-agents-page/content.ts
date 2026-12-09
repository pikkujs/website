import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against @pikku/cli 0.12.221 (its command wiring, commands/{skills,doc,meta,graph,knowledge-*}.js, the bundled
   changes addon) with @pikku/skills 0.12.82 and @pikku/knowledge 0.12.23, and by running skills, doc, changes and the
   knowledge checks in scratch directories and against the shop. */

const CLI = { to: '/docs/pikku-cli', label: 'Read the CLI reference' }

/** An agent asked to email shoppers when the sold-out decaf is back. */
export const STORY: DeckItem[] = [
  { name: 'Teach it', title: 'Install the skills into your agent', text: 'Copies the skills that ship with the CLI into .claude/skills: 41 of them, on wiring functions, querying with Kysely, permissions, workflows, scenarios and more. Claude Code, opencode and pi are supported.', snippet: 'cmd-ag-skills', more: CLI },
  { name: 'Hand it the task', title: 'File the change', text: 'The change goes on a local queue in your repository, numbered, with the title and anything else you say.', snippet: 'cmd-ch-file' },
  { name: 'The map', title: 'The whole project in one read', text: 'Tables, workflows, permissions, middleware, wires, screens, and one line per function saying whether it is exposed. Read from your source on each run.', snippet: 'cmd-ag-map', main: true },
  { name: 'Find the code', title: 'Search by meaning, not by file', text: 'Matches functions, wires, tables and their columns, screens, services and messages that start with each word.', snippet: 'cmd-ag-grep' },
  { name: 'Read the table', title: 'What the columns hold', text: 'For restockAlert: the type of each column, that email is personal data, and that status is waiting or sent.', snippet: 'cmd-ag-table' },
  { name: 'Who calls it', title: 'Everything around one function', text: 'Who calls it, through which wire, what it calls, and the permissions, middleware and scopes in front of it.', snippet: 'cmd-ag-graph' },
  { name: 'Look up the API', title: 'The installed version, not the training data', text: 'pikku doc answers from the surface of the @pikku packages you have installed. --ai adds which skill teaches each part.', snippet: 'cmd-ag-doc' },
  { name: 'Claim it', title: 'Take the change, so no one else does', text: 'A claim is a lease, thirty minutes unless renewed. A change that creates or alters tables needs a plan first.', snippet: 'cmd-ch-claim' },
  { name: 'Ask a person', title: 'Stop and ask, instead of guessing', text: 'The change waits as needs answer until someone replies.', snippet: 'cmd-ch-ask' },
  { name: 'Finish', title: 'Done means it builds', text: 'The commit must carry the change’s Change-Id, the tree must be clean, and in a Pikku project pikku check, which runs codegen and the type check, must pass.', snippet: 'cmd-ch-done' },
]

const LEARN = 'learn'
const READ = 'read'
const TRACK = 'track'
const REMEMBER = 'remember'
const IMPORT = 'import'

const CMDS: DeckItem[] = [
  { group: LEARN, name: 'skills list', title: 'What there is to install', text: 'Marks the skills already present for each agent.', snippet: 'cmd-ag-skills-list' },
  { group: LEARN, name: 'skills install --update', title: 'After upgrading the CLI', text: 'Installed skills are skipped unless you pass --update.', snippet: 'cmd-ag-skills-update' },
  { group: LEARN, name: 'doc', title: 'The API, from the installed packages', text: 'Takes an export, a topic or an error code such as PKU641. Works offline, with no project.', snippet: 'cmd-ag-doc' },
  { group: LEARN, name: 'examples list', title: 'Worked examples', text: 'Examples bundled with the CLI. examples show prints one, and examples add writes it into your project for a table you name, without overwriting files.', snippet: 'cmd-ag-examples' },
  { group: READ, name: 'meta context', title: 'The project map', text: '--json gives the same as data.', snippet: 'cmd-ag-map' },
  { group: READ, name: 'meta grep', title: 'Search the project', text: 'a|b matches either. At most 20 rows.', snippet: 'cmd-ag-grep' },
  { group: READ, name: 'meta db', title: 'Tables and columns', text: 'Reads the generated schema, so run pikku all first.', snippet: 'cmd-ag-table' },
  { group: READ, name: 'meta screens', title: 'Pages and what they call', text: 'Each route of the app, the functions it reaches and its file.', snippet: 'cmd-ag-screens' },
  { group: READ, name: 'graph', title: 'One function’s neighbours', text: 'A mistyped name gets a suggestion.', snippet: 'cmd-ag-graph' },
  { group: READ, name: 'meta apply', title: 'Edit a function’s settings', text: 'Changes a description, tags, expose, readonly, permissions and the like from a JSON file, in your source. Run pikku all after.', snippet: 'cmd-ag-apply' },
  { group: TRACK, name: 'changes list', title: 'The queue', text: 'Open changes and their status; --include-done adds finished ones.', snippet: 'cmd-ch-list' },
  { group: TRACK, name: 'changes file', title: 'Add a change', text: 'Also takes a body, a route, a dependency on another change, or a whole plan at once.', snippet: 'cmd-ch-file' },
  { group: TRACK, name: 'changes wait', title: 'Wait for work', text: 'Polls until something is ready; with --claim it takes it.', snippet: 'cmd-ch-wait' },
  { group: TRACK, name: 'changes claim', title: 'Take one', text: 'With --worktree it also makes a separate checkout to work in.', snippet: 'cmd-ch-claim' },
  { group: TRACK, name: 'changes ask · reply', title: 'A question and its answer', text: 'reply --person is the answer from you, and lets the change move again.', snippet: 'cmd-ch-reply' },
  { group: TRACK, name: 'changes done', title: 'Close it', text: 'Refused until the commit and the checks are right.', snippet: 'cmd-ch-done' },
  { group: IMPORT, name: 'import n8n', title: 'Turn an n8n export into a workflow', text: 'Takes one export, a folder of them, or a file holding several. It writes the workflow graph, a start file for what triggers it, the addons its nodes resolve to, a manifest of the integrations it needs, and a stub function for every node it could not map. --out says where; without it, scaffold.functionDir, then the working directory.', snippet: 'cmd-n8n-import' },
  { group: IMPORT, name: 'import n8n --setup', title: 'Install what it needs', text: 'After the import, installs the addons the nodes name, runs pikku all --tsc-summary and prints what each graph still needs, such as missing inputs and stubs.', snippet: 'cmd-n8n-setup' },
  { group: REMEMBER, name: 'a note', title: 'One file for each thing worth remembering', text: 'A note is a markdown file under knowledge/ and its path is its identity, so moving it renames it. Only type is required in the frontmatter. title, description, resource, tags and timestamp are read as well. resource names the code the note is about, and knowledge validate fails when that code is gone.', snippet: 'kn-note', focus: [['type: decision', 'tags: [authorization, rbac]']] },
  { group: REMEMBER, name: 'sections', title: 'Each folder answers one question', text: 'The folders it knows are entities, decisions (with design, internals and security under it), questions and wishlist. Every folder needs its own index.md saying what belongs in it, and knowledge validate warns about one without, or a note left at the root. Folders that copy what the project already declares, such as virtual-users, scenarios, schemas, tables and routes, are errors, because the copy drifts.' },
  { group: REMEMBER, name: 'knowledge validate', title: 'Check the notes', text: 'Notes in knowledge/ say what the app is and why. This checks their format and the code they point at, and warns about functions, tables and workflows no note describes.', snippet: 'cmd-kn-validate' },
  { group: REMEMBER, name: 'knowledge index', title: 'Keep the indexes current', text: 'Rewrites only the marked index blocks in the notes. --check reports stale indexes without writing, so CI can gate on it.', snippet: 'cmd-kn-index' },
  { group: REMEMBER, name: 'knowledge gaps', title: 'Notes nothing has built yet', text: 'Lists notes no filed change builds, so they can become changes.', snippet: 'cmd-kn-gaps' },
]

export const COMMAND_GROUPS = inGroups(CMDS, [
  [LEARN, 'Learn Pikku'],
  [READ, 'Read the project'],
  [TRACK, 'Track the work'],
  [REMEMBER, 'Remember why'],
  [IMPORT, 'Bring workflows in'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'An n8n node the importer cannot map becomes a stub that throws when it runs. Implement it, or add the addon it needs. Do not edit the generated files to hide one.' },
  { text: 'A workflow the importer cannot take, such as one that refers to another workflow, is reported and skipped, and nothing partial is written for it. A batch imports the rest and exits with 1 if any failed, so read the log to see what landed.' },
  { text: 'An addon the registry does not publish is left out of the addons file, and its nodes stay stubs. Report the missing integration instead of writing a client for one workflow.' },
  { text: 'skills install --core leaves out pikku-changes, which changes next --exec needs. Install without --core.' },
  { text: 'Codex and Gemini are not supported yet; the CLI says so and stops.' },
  { text: 'The queue lives in your repository’s git folder, shared by every worktree and never committed. With cloud.projectId set it lives in Pikku Studio instead, and needs you signed in.' },
  { text: 'In the local queue, changes ask --option and changes shot --image store nothing.' },
  { text: 'meta functions get returns no JSON schema. Use meta schemas get with the schema’s name.' },
  { text: 'The CLI does not write an AGENTS.md or CLAUDE.md.' },
  { text: 'Generated files are the same every time for the same source. The starter template’s .gitignore leaves out .pikku and the *.gen.* files, so a fresh checkout or a CI job has to run pikku all before it type-checks or runs tests, and an agent has to run it after editing a function.' },
]

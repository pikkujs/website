import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'

/* Checked against the published @pikku/cli 0.12.221 and @pikku/core 0.12.166: versions init, update and check run on
   the shop, a changed published contract (PKU861), the version a graph workflow records for a step, a mocked function
   left out of the manifest, and core's workflow-version-fallback for runs that started before a change. */

const err = (code: string) => ({ to: `/docs/pikku-cli/errors/${code}`, label: `What ${code.toUpperCase()} means` })
const WORKFLOWS = { to: '/wires/workflow', label: 'Read more about workflows' }

/** One change to the shop's getItem, from the day it shipped to the day v1 is still answering. */
export const STORY: DeckItem[] = [
  { name: 'Record the contract', title: 'getItem’s contract is written down', text: 'The web app calls getItem, a phone app built against it is in people’s pockets, and a workflow is halfway through a run that uses it. versions init creates versions.pikku.json once, and versions update fills it with a hash of each function’s input and output schema. Commit the file, so a contract change shows up in the diff.', snippet: 'cmd-versions-start' },
  { name: 'The output changes', title: 'Then the item grows new fields', text: 'The product page wants stock and a picture, so getItem’s output gains stock, imageUrl and more besides. Callers built against the old shape do not know about them, and some may not cope.', snippet: 'shopItemOutput', focus: ['stock:', 'imageUrl:'] },
  { name: 'The check notices', title: 'The published version won’t quietly change', text: 'A recorded version is immutable. pikku all reports that the contract changed, leaves versions.pikku.json as it was and carries on building. pikku versions check fails, naming the function and the way out: revert the change, or add a version.', snippet: 'cmd-versions-check', more: err('pku861') },
  { name: 'Keep v1 beside v2', title: 'The old version stays, under its own name', text: 'Copy the old function, export it as getItemV1 with version: 1, and give the new one version: 2. Pikku drops the V1 suffix, so the two are getItem@v1 and getItem@v2: one name with two contracts, each with its own code. Versions go up one at a time.', snippet: 'shopVersionedItem', focus: ['export const getItemV1', 'version: 1', 'export const getItem =', 'version: 2'], main: true, more: err('pku864') },
  { name: 'The plain name moves', title: 'The plain name follows the newest', text: 'The next build records v2 in the manifest, and the plain name getItem now means the newest version. Code that asks for getItem gets v2; code that asks for getItem@v1 keeps getting v1.', snippet: 'co-versioning-invoke', focus: ["rpc.invoke('getItem'", "rpc.invoke('getItem@v1'"] },
  { name: 'Old apps keep working', title: 'Apps built last month still get v1', text: 'Each version of an exposed function can be called by its own name, so a client that asks for getItem@v1 keeps getting the shape it knows. Once you delete v1, that call is refused with a message to update the client, rather than handed v2.', snippet: 'vs-client', focus: ["'getItem@v1'"] },
  { name: 'Running workflows', title: 'A run in progress finishes on what it started with', text: 'When a graph workflow is built, each step is recorded with the version it resolves to: this one’s look step is stored as getItem@v2. A run that started before a change resumes on the graph it started with. A workflow with inline steps (pikkuWorkflowComplexFunc) cannot be replayed against a changed definition, so such a run fails with a version conflict.', snippet: 'vs-graph', focus: ["look: 'getItem'"], more: WORKFLOWS },
  { name: 'CI holds the line', title: 'And CI catches the one you missed', text: 'Run pikku versions check before pikku all in CI. It fails on a changed published contract, on a version that skips a number, on a version in code that the manifest never recorded (usually a merge conflict), and on a manifest whose latest field disagrees with its own versions.', snippet: 'cmd-versions-check', more: err('pku863') },
]

const CMD = 'commands'
const CODE = 'code'

/** The commands and what you write on the function. */
const SETTINGS: DeckItem[] = [
  { group: CMD, name: 'pikku versions init', title: 'Start recording', text: 'Writes an empty versions.pikku.json in the project root. Without it nothing is recorded and pikku versions check fails. --force overwrites an existing one.', snippet: 'cmd-versions-init', more: err('pku860') },
  { group: CMD, name: 'pikku versions update', title: 'Record what changed', text: 'Adds new functions and new versions to the manifest. It does not overwrite a published version. pikku all runs it for you.', snippet: 'cmd-versions-update' },
  { group: CMD, name: 'pikku versions check', title: 'Gate CI on it', text: 'Compares the code with the committed manifest, prints each problem and how to fix it, and exits non-zero. A recorded version never changes, versions count up by one, and two functions can’t claim the same one.', snippet: 'cmd-versions-check', more: err('pku864') },
  { group: CODE, name: 'version', title: 'Say which version this is', text: 'A whole number from 1, written as a literal. Leave it off a function that has never changed. Beside versioned ones, a function without it counts as the newest.', snippet: 'shopVersionedItem', focus: ['version: 1', 'version: 2'] },
  { group: CODE, name: 'getItemV1', title: 'Name the old one', text: 'An export ending in V and its version number is filed under the base name, so getItemV1 with version: 1 is getItem@v1.', snippet: 'shopVersionedItem', focus: ['export const getItemV1'] },
  { group: CODE, name: 'override', title: 'Or name the base yourself', text: 'A function whose export name doesn’t follow that pattern sets override to the base name, or it counts as a different function.', snippet: 'vs-override', focus: ['export const legacyGetItemName', 'override:', 'version: 1'] },
  { group: CODE, name: 'getItem@v1', title: 'Ask for a version by name', text: 'rpc.invoke, a workflow step or a client can name a version. Inside your app, a version that no longer exists resolves to the newest with a warning; a caller from outside is refused instead.', snippet: 'co-versioning-invoke', focus: ["rpc.invoke('getItem@v1'"] },
  { group: CODE, name: 'mock', title: 'A shape that may still move', text: 'A mocked function has an input and an output but no body yet. It is not put in the manifest, so its shape can change freely.', snippet: 'vs-mock', focus: ['mock: true'] },
]

export const SETTING_GROUPS: DeckItem[] = [
  ['The commands', CMD],
  ['On the function', CODE],
].map(([title, group]) => ({ name: title, title, text: '', parts: SETTINGS.filter((p) => p.group === group) }))

export const GOTCHAS: Gotcha[] = [
  { text: 'The hashes cover the input and output schemas only. Change what a function does without changing its shape and nothing is reported. Bugs in an old version’s body can be fixed freely.' },
  { text: 'Keeping an old version means keeping its code. Pikku does not translate a version 1 call into a version 2 one.' },
  { text: 'While a recorded schema has changed, versions update saves nothing at all, not even new functions. It prints the error and exits normally, and pikku all does the same and keeps building. Add --fail-on-error to pikku all to make it fail.', to: '/docs/pikku-cli/errors/pku861' },
  { text: 'The recorded and current hashes in that error are the input schema only, so if you changed just the output, the two print the same value.' },
  { text: 'versions update still records a skipped number or an unrecorded old version as it finds them, and so does pikku all. Once that rewritten manifest is committed, versions check passes. Run the check before update or a build, and review changes to versions.pikku.json as you would code.' },
  { text: 'The check does not catch a version you delete. Removing getItemV1 is not an error, and changing version from 1 to 2 without keeping the old export drops version 1. It also skips new functions, which can start at any version, and incoming webhook receivers, which are left out of the manifest.' },
  { text: 'In CI, run the check before any step that runs pikku all, because a build can add to the manifest before the check reads it. The check does not change the manifest.' },
  { text: 'A run of a workflow with inline steps (pikkuWorkflowComplexFunc) that started before a change fails with a version conflict. Graph workflows resume on the graph they started with.', to: '/wires/workflow' },
]

import type { DeckItem } from '@/components/Story/Deck'
import { inGroups } from '@/components/Story/Timeline'

/* Checked against the published @pikku/core 0.12.166 (dist/wirings/agent-scorer: agent-scorer, -live, -sampling,
   -grade, -judge, -worker) and @pikku/cli 0.12.221 (register-scenario-instrumentation: pikkuScenarioGradeRun), and
   pikku origin/main. The shop's scorers are .template-online-shop/packages/functions/src/wirings/shop.scoring.ts,
   attached in shop.bot.ts; the reference judge is lib/examples/scoring.example.ts. */

export const STORY: DeckItem[] = [
  { name: 'A scorer', title: 'Code that reads the finished run', text: 'pricesComeFromTools gets the run’s question, answer, tool calls and token usage, and returns a score from 0 to 1 with a reason. If the shop assistant quotes a price without calling getItem or listItems, it scores 0. It runs in your process, so it may use your services.', snippet: 'agentScorer', focus: ['score:'], main: true },
  { name: 'A judge', title: 'A model for what code can’t check', text: 'answersTheShopper names a model and a goal. Pikku writes the prompt, calls the model with no tools, and makes it answer with a score and a reason, so you write a rubric rather than a parser.', snippet: 'agentJudge', focus: ['model:', 'goal:'] },
  { name: 'Attach them', title: 'The agent lists the ones that grade it', text: 'scorers names them by their exported names. A name that does not resolve is logged and skipped rather than failing a run that has already answered.', snippet: 'aiAgent', focus: ['scorers:'], more: { to: '/wires/agent', label: 'Read more about agents' } },
  { name: 'On live runs', title: 'Graded after the answer is sent', text: 'When a run finishes, each scorer decides from the run’s id whether this run is in its sample, so a retry lands the same way. Those that are go on a queue, code on a fast lane and judges on a slow one, and the grade is saved with the run. Grading never delays or fails the answer; without a queue service it is skipped with a warning.', snippet: 'agentJudge', focus: ['sampleRate:'] },
  { name: 'In tests', title: 'Some judges need the right answer', text: 'A judge declared requiresReference grades against an answer key. Live traffic has none, so it is never sampled there: it runs only when a scenario grades a run and supplies the right answer. A grade taken in a test is returned to the test, not saved with the live ones.', snippet: 'sc-reference-judge', focus: ['requiresReference:'] },
]

const BOTH = 'both'
const CODE = 'code'
const MODEL = 'model'

export const SETTING_GROUPS = inGroups([
  { group: BOTH, name: 'name · description', title: 'What it is called and what it grades', text: 'The name is unique in the project and is what a saved grade is filed under; the description is one line for whoever reads the score later.', snippet: 'agentScorer', focus: ['name:', 'description:'] },
  { group: BOTH, name: 'sampleRate', title: 'How many live runs it grades', text: 'A fraction from 0 to 1. Leave it out and every run is graded. Anything outside 0 to 1 is refused when the scorer is declared.', snippet: 'agentScorer', focus: ['sampleRate:'] },
  { group: BOTH, name: 'requiresReference', title: 'Only in tests', text: 'Grades against a known answer, so it is never run on live traffic.', snippet: 'sc-reference-judge', focus: ['requiresReference:'] },
  { group: CODE, name: 'score', title: 'The grade itself', text: 'Read the finished run and return a score from 0 to 1, with an optional reason and metadata. It may be async.', snippet: 'agentScorer', focus: ['score:'] },
  { group: MODEL, name: 'model · goal', title: 'Who grades, and against what', text: 'The model that grades, not the one being graded, and what a good answer looks like.', snippet: 'agentJudge', focus: ['model:', 'goal:'] },
  { group: MODEL, name: 'toolCalls', title: 'How much of the run the judge sees', text: 'names, the default, shows which tools were called, enough to tell an answer backed by a tool from an invented one. full adds their arguments and results; off shows only the question and the answer. The judge is a third-party model, so names keeps your rows out of it.', snippet: 'agentJudge', focus: ['toolCalls:'] },
  { group: MODEL, name: 'prompt', title: 'Write the prompt yourself', text: 'Replaces the prompt Pikku writes from the goal. The answer is still forced into a score and a reason.', snippet: 'sc-reference-judge', focus: ['prompt:'] },
], [[BOTH, 'Every scorer'], [CODE, 'Code scorers'], [MODEL, 'Judges']])

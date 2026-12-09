import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const MIDDLEWARE = { to: '/docs/core-features/middleware', label: 'Read more about middleware' }

/** One tick, in the order it happens: wireScheduler, a scheduler service or platform timer, then runScheduledTask (core/wirings/scheduler/scheduler-runner.ts). */
export const STORY: DeckItem[] = [
  { name: 'Wire', gist: 'A name, a schedule, a function', title: 'The shop wires its morning report', text: 'dailySalesReport is wired to 0 6 * * *, six in the morning, with a timing middleware around it. The name must be unique: wiring a second task with the same name throws.', snippet: 'cronWirings' },
  { name: 'A clock', gist: 'Something has to keep time', title: 'A scheduler picks up every task', text: 'Wiring alone schedules nothing. When a scheduler service starts, it reads every wired task: the in-process one starts a cron job for each, while the BullMQ, pg-boss and NATS ones store the schedule in Redis, Postgres or the broker. On AWS Lambda, Azure Functions and Cloudflare, the platform’s own timer calls in instead.', more: { to: '/wires/queue', label: 'See the pg-boss runtime' }, snippet: 'api-scheduler' },
  { name: 'The tick', gist: 'The task is run by name', title: 'The time comes, and the task is run', text: 'The scheduler runs the task by its name. A new trace starts for the run. There is no session, unless whoever runs it passes one.', snippet: 'cronWirings', focus: ['name: \'dailySalesReport\'', 'schedule: \'0 6'] },
  { name: 'The wire', gist: 'Name, schedule and the time', title: 'The run knows what it is', text: 'The function’s wire gets a scheduledTask with the task’s name, its schedule, the time this run started, and a skip to end the run early.', snippet: 'ft-cron-wire' },
  { name: 'Middleware', gist: 'Wraps every run', title: 'Middleware wraps the run', text: 'The task’s middleware runs around the function. There is no request to read, so it is for timing, locking and clean-up rather than sign-in. The shop’s timingMiddleware logs how long each report took.', snippet: 'cronMiddleware', more: MIDDLEWARE },
  { name: 'Your function', gist: 'No input, no caller', title: 'Your function runs', text: 'dailySalesReport takes no input and returns nothing: nobody called it, so there is nobody to answer. It reads yesterday’s orders and logs the summary with the services it already has.', snippet: 'dailySalesReport', main: true },
  { name: 'Skip', gist: 'Nothing to do this time', title: 'Or it decides to skip', text: 'Calling skip ends the run on the spot, with a reason. The in-process scheduler records it as skipped rather than failed, and the next tick runs as usual.', snippet: 'cronSkip' },
  { name: 'Errors', gist: 'Logged, and the clock keeps going', title: 'A failed run is logged', text: 'A thrown error is logged and handed back to the scheduler, so it can tell a failure from a skip. The schedule stays: the next tick runs as normal.', snippet: 'wb-cron-error-handling' },
  { name: 'History', gist: 'Last run and next run', title: 'And the run is written down', text: 'The in-process scheduler keeps the last fifty runs of each task, with their status, how long they took and any error, and knows when the next run is due. A task it has not run yet has an empty history.', snippet: 'ft-cron-history', focus: ['getTaskRuns'] },
]

const TASK = 'the task'
const RUN = 'during a run'
const LATER = 'once, later'

/** wireScheduler (core/wirings/scheduler/scheduler.types.ts), the scheduledTask wire, and SchedulerService (core/services/scheduler-service.ts). */
export const PROPERTIES: DeckItem[] = [
  { group: TASK, name: 'name', title: 'Name it', text: 'Unique across the project. It is how the task shows up in logs and how a scheduler service runs it.', snippet: 'wireScheduler' },
  { group: TASK, name: 'schedule', title: 'Say when', text: 'Five fields: minute, hour, day of month, month and day of week. 0 9 * * 1 is nine on Monday morning. The in-process scheduler reads it in the time zone of the machine that runs it.', snippet: 'wb-cron-expressions' },
  { group: TASK, name: 'func', title: 'Point it at a function', text: 'A sessionless function with no input and no output.', snippet: 'wb-cron-void-func' },
  { group: TASK, name: 'middleware', title: 'Wrap every run', text: 'Runs around each run of this task, after any global middleware.', snippet: 'wb-cron-middleware-wiring', more: MIDDLEWARE },
  { group: TASK, name: 'tags', title: 'Choose what goes in a build', text: 'Filters the task in or out of a build. It has no effect at runtime.', snippet: 'wb-cron-basic-wiring' },
  { group: RUN, name: 'executionTime', title: 'When this run started', text: 'The time on the wire for this run, along with the task’s name and schedule, for logs and time windows.', snippet: 'wb-cron-metrics-middleware' },
  { group: RUN, name: 'skip', title: 'End the run early', text: 'Stops the run with an optional reason. The task stays scheduled.', snippet: 'cronSkip' },
  { group: LATER, name: 'scheduleRPC', title: 'Run a function once, later', text: 'For one-off work rather than a timetable: run a named function after a delay such as 30m, with its data, and a session if you pass one. It hands back an id.', snippet: 'co-scheduler-rpc' },
  { group: LATER, name: 'unschedule', title: 'Call it off', text: 'Cancels a one-off run by its id, before it fires.', snippet: 'ft-cron-unschedule', focus: ['unschedule('] },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(PROPERTIES, [
  [TASK, 'The task'],
  [RUN, 'During a run'],
  [LATER, 'Once, later'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'A schedule follows the clock of whatever runs it, so 0 6 * * * is six in that machine’s time zone, not UTC.' },
  { text: 'The in-process scheduler runs in every process that starts it. Run two copies of your server and each task runs twice; use the BullMQ, pg-boss or NATS scheduler to run it once.' },
  { text: 'With the in-process, pg-boss and NATS schedulers, a tick missed while nothing was running is not made up later.' },
  { text: 'On AWS Lambda and Azure Functions, the platform’s own timer decides when, and a timer runs every scheduled task in that deployed function. On Cloudflare a cron trigger runs the task whose schedule is the same string, so two tasks with one schedule string run only the first.' },
  { text: 'Only the in-process scheduler keeps a history of runs, and it does not retry a failed one.' },
]

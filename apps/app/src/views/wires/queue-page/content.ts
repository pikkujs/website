import type { DeckItem } from '@/components/Story/Deck'
import type { Gotcha } from '@/components/Story/GoodToKnow'
import { inGroups } from '@/components/Story/Timeline'

const MIDDLEWARE = { to: '/core/middleware', label: 'Read more about middleware' }
const ERRORS = { to: '/core/errors', label: 'Read more about errors' }

/** One job, in the order it happens: QueueService.add, the backend, then runQueueJob (core/wirings/queue/queue-runner.ts) and the adapter's handling of what it throws. */
export const STORY: DeckItem[] = [
  { name: 'Add', gist: 'A function hands off the work', title: 'A function adds a job', text: 'When checkout marks an order paid, finalizeOrder adds a job to send-order-confirmation with the order and user ids, and carries on. The call resolves to the job’s id. The payload has to be safe to store: a secret value anywhere inside it fails to compile.', snippet: 'queuePublish' },
  { name: 'Options', gist: 'Delay, priority, attempts', title: 'It can say how and when', text: 'The same call can delay the job, give it a priority, allow several attempts with a backoff between them, or give it its own id. The job also carries the trace of the function that added it, so its run shows up under the same trace.', snippet: 'wb-queue-add-job' },
  { name: 'Who sent it', gist: 'Signed, or not at all', title: 'A user id goes along only when it is signed', text: 'A job can name the user it runs for. Wrap the queue service, in the host’s platform services module, in SignedQueueService and that id is signed with the PIKKU_QUEUE_IDENTITY_SECRET secret, together with the queue, the job id and the data.', snippet: 'ft-queue-signed' },
  { name: 'The backend', gist: 'Redis, Postgres, NATS, SQS…', title: 'The job waits in your backend', text: 'BullMQ keeps it in Redis, pg-boss in Postgres, NATS in a JetStream stream, and on AWS and Cloudflare it is a message in SQS or a Cloudflare queue. Until a worker takes it, it is waiting, or delayed if it was asked to wait.', snippet: 'api-queue' },
  { name: 'Picked up', gist: 'The adapter hands it to Pikku', title: 'A worker picks it up', text: 'At start-up the adapter registers every wired worker with the backend, applying the settings it supports and warning about the rest. For each job it receives, it hands the job to Pikku, which continues the job’s trace.', snippet: 'queueWirings' },
  { name: 'Identity', gist: 'Checked before the function runs', title: 'The signature is checked', text: 'If the job names a user, the signature is verified first. An unsigned or tampered claim is logged and dropped, and the job runs without it. There is no session: a job has no request to sign in from.', snippet: 'ft-queue-job-options', focus: ['pikkuUserId'] },
  { name: 'Checks', gist: 'Input schema and middleware', title: 'Then it is checked like any call', text: 'The payload is validated against the function’s input schema, so a malformed job is rejected before the body runs. The worker’s middleware wraps the run, for tracing, locking or clean-up.', more: MIDDLEWARE, snippet: 'ft-queue-worker', focus: ['middleware:'] },
  { name: 'Your function', gist: 'The same one you call elsewhere', title: 'Your function runs', text: 'sendOrderConfirmation gets the order and user ids as its input, as it would from any other caller. Its wire also has a queue object: the queue’s name, the job id, the verified user id if there is one, and controls for this job.', snippet: 'sendOrderConfirmation', main: true },
  { name: 'Progress', gist: 'Reported back as it goes', title: 'It can report progress', text: 'updateProgress takes a number, a string or an object. On BullMQ it is stored on the job, where whoever is watching can read it. Elsewhere it is written to the log.', snippet: 'queueJobControl' },
  { name: 'Outcome', gist: 'Done, tried again, or dropped', title: 'The job ends one of three ways', text: 'Return, and the job is completed. Throw, or call queue.fail, and that attempt failed: the backend tries again while the job has attempts left, then marks it failed. Call queue.discard, and the job ends there without another attempt.', snippet: 'wb-queue-error-handling', more: ERRORS },
  { name: 'Result', gist: 'Where the backend keeps one', title: 'And the result can be read back', text: 'BullMQ and pg-boss keep jobs, so you can look one up by id, read its status and progress, or wait for it to finish and take its result. SQS, Cloudflare Queues and NATS deliver and forget, so there is nothing to look up.', snippet: 'wb-queue-wait-for-completion' },
]

const WIRE = 'the wiring'
const BACKEND = 'the backend'
const WORKER = 'the worker'
const JOB = 'each job'

/** wireQueueWorker, PikkuWorkerConfig and JobOptions (core/wirings/queue/queue.types.ts), with each adapter's configMappings. */
export const PROPERTIES: DeckItem[] = [
  { group: WIRE, name: 'name', title: 'Name the queue', text: 'The string the producer and the worker share. Whoever adds a job names the same queue, so it is the contract between them.', snippet: 'queueWirings' },
  { group: WIRE, name: 'func', title: 'Point it at a function', text: 'The function that runs for each job. It must be sessionless, and its input schema is the job’s payload.', snippet: 'sendOrderConfirmation' },
  { group: WIRE, name: 'middleware', title: 'Wrap every job', text: 'Runs around each job. There is no request to read, so this is for tracing, locking and clean-up rather than sign-in.', more: MIDDLEWARE, snippet: 'ft-queue-worker', focus: ['middleware:'] },
  { group: WIRE, name: 'tags', title: 'Choose what goes in a build', text: 'Filters the worker in or out of a build. It has no effect at runtime.', snippet: 'ft-queue-worker', focus: ['tags:'] },
  { group: WORKER, name: 'batchSize', title: 'How many at once', text: 'The number of jobs a worker runs at the same time. BullMQ, pg-boss and NATS all apply it.', snippet: 'queueConfig' },
  { group: WORKER, name: 'groupConcurrency', title: 'A fair share per tenant', text: 'A limit per group, such as a customer, with optional tiers. pg-boss applies it and caps it at batchSize; BullMQ and NATS ignore it with a warning.', snippet: 'ft-queue-worker', focus: ['groupConcurrency'] },
  { group: WORKER, name: 'lockDuration', title: 'How long a job may take', text: 'In milliseconds, how long a worker holds a job before the backend assumes it died. BullMQ and NATS apply it.', snippet: 'wb-queue-lock-duration' },
  { group: WORKER, name: 'pollInterval', title: 'How often to look', text: 'In milliseconds, for backends that poll. pg-boss applies it; BullMQ is pushed jobs and ignores it.', snippet: 'ft-queue-worker', focus: ['pollInterval:'] },
  { group: WORKER, name: 'removeOnComplete', title: 'Keep the finished ones', text: 'How many completed jobs to keep, a count rather than an age. BullMQ applies it; pg-boss and NATS keep jobs their own way and warn.', snippet: 'ft-queue-worker', focus: ['removeOnComplete:'] },
  { group: WORKER, name: 'removeOnFail', title: 'Keep the failed ones', text: 'How many failed jobs to keep, again a count. BullMQ applies it; the others warn.', snippet: 'ft-queue-worker', focus: ['removeOnFail:'] },
  { group: WORKER, name: 'maxStalledCount', title: 'Recover a stalled job', text: 'How many times BullMQ may pick a job up again after its worker stalled. BullMQ only.', snippet: 'ft-queue-worker', focus: ['maxStalledCount:'] },
  { group: WORKER, name: 'drainDelay', title: 'Rest when it is empty', text: 'In seconds, how long BullMQ waits on an empty queue before asking again. BullMQ only.', snippet: 'ft-queue-worker', focus: ['drainDelay:'] },
  { group: WORKER, name: 'autorun', title: 'Start straight away', text: 'Whether the BullMQ worker starts taking jobs as soon as it is created. BullMQ only.', snippet: 'ft-queue-worker', focus: ['autorun:'] },
  { group: WORKER, name: 'name', title: 'Name the worker', text: 'A name to recognise the worker by in BullMQ’s own tools. BullMQ only.', snippet: 'wb-queue-worker-config' },
  { group: BACKEND, name: 'BullServiceFactory', title: 'BullMQ, over Redis', text: 'From @pikku/queue-bullmq. With no argument it connects to Redis on localhost:6379; pass ioredis options to change that. Create the singleton services with its queue service first, then call registerQueues on its workers, which takes its logger from them. close() stops the workers and the scheduler.', snippet: 'qb-bullmq', focus: ['new BullServiceFactory', 'queueService:', 'registerQueues', 'bull.close'] },
  { group: BACKEND, name: 'PgBossServiceFactory', title: 'pg-boss, over Postgres', text: 'From @pikku/queue-pg-boss. It takes a connection string or pg-boss options, and starts pg-boss on init. The order is the same: services first, then registerQueues. close() stops pg-boss.', snippet: 'qb-pg-boss', focus: ['new PgBossServiceFactory', 'queueService:', 'registerQueues', 'boss.close'] },
  { group: BACKEND, name: 'NatsServiceFactory', title: 'NATS JetStream', text: 'From @pikku/queue-nats. The stream holds every queue under the subject prefix. replicas is 1 unless you set it, and defaultConsumerConfig applies to every consumer. close() stops the workers and the scheduler, then drains the connection so pending acks are sent.', snippet: 'qb-nats', focus: ['new NatsServiceFactory', 'duplicateWindowMs', 'registerQueues', 'nats.close'] },
  { group: JOB, name: 'delay', title: 'Not before', text: 'In milliseconds, how long the job waits before a worker may take it. On SQS the most it can wait is 15 minutes.', snippet: 'wb-queue-add-job' },
  { group: JOB, name: 'priority', title: 'Which goes first', text: 'Orders waiting jobs. Which way the numbers run is the backend’s: on BullMQ a lower number goes first, on pg-boss a higher one.', snippet: 'wb-queue-add-job' },
  { group: JOB, name: 'attempts', title: 'How many tries', text: 'How many times the job may run before it is marked failed. Throwing, or calling queue.fail, uses up one attempt.', snippet: 'wb-queue-add-job' },
  { group: JOB, name: 'backoff', title: 'How long between tries', text: 'A kind, such as fixed or exponential, and a delay in milliseconds, passed on to the backend’s own retry.', snippet: 'ft-queue-job-options', focus: ['backoff'] },
  { group: JOB, name: 'jobId', title: 'Your own id', text: 'Give the job an id of your own, such as confirm- and the order id, to find it again later.', snippet: 'wb-queue-add-job' },
  { group: JOB, name: 'group', title: 'Count against a group', text: 'The group, and tier, this job counts against for the worker’s groupConcurrency.', snippet: 'ft-queue-job-options', focus: ['group:'] },
  { group: JOB, name: 'pikkuUserId', title: 'Run on someone’s behalf', text: 'The user the job runs for. It reaches the worker only when the queue service signs it; otherwise it is dropped.', snippet: 'ft-queue-job-options', focus: ['pikkuUserId'] },
  { group: JOB, name: 'traceparent', title: 'Move it to another trace', text: 'Filled in from the calling function when left out. Set it only to put the job on a different trace.', snippet: 'ft-queue-traceparent', focus: ['traceparent'] },
]

/** The same settings, gathered under where each one lives. */
export const PROPERTY_GROUPS = inGroups(PROPERTIES, [
  [WIRE, 'The wiring'],
  [WORKER, 'The worker'],
  [JOB, 'Each job'],
  [BACKEND, 'Choosing a backend'],
])

export const GOTCHAS: Gotcha[] = [
  { text: 'Each backend applies only some worker settings, and warns at start-up about the ones it ignored. No shipped adapter applies prefetch or visibilityTimeout.' },
  { text: 'SQS, Cloudflare Queues and NATS keep no results, so a job cannot be looked up or waited on there. SQS also caps a delay at 15 minutes.' },
  { text: 'On Cloudflare Queues every error goes back to the batch, so a discarded job is tried again like a failed one.' },
  { text: 'Without SignedQueueService and its secret, a job never carries a user id to the worker.' },
  { text: 'The in-memory queue is for development and tests: jobs still waiting when the process stops are lost.' },
  { text: 'The errors option on a worker is in the types, but nothing reads it at runtime. A thrown error is retried like any other.' },
  { text: 'NATS needs a server on 2.14 or newer: delays and cron ride JetStream message schedules, and the factory refuses an older server when it starts.' },
  { text: 'On NATS, jobId dedupes only inside duplicateWindowMs, and the server’s own default is two minutes. Set it on purpose if a retrying producer relies on it. A job is removed the moment it is acknowledged, so success and failure rates come from telemetry, not from the stream.' },
  { text: 'The NATS client reconnects for ever. If the connection closes for good, nothing reopens it, so give the factory an onConnectionLost that fails a readiness check or exits and lets a supervisor restart the process.' },
  { text: 'SQSQueueService, from @pikku/aws-services, supports standard queues only, delays a job by at most 900 seconds (15 minutes), and cannot report a job’s status or result, because it is fire and forget and getJob throws.' },
]

import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/queue'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/queue')({
  head: () => pageHead({ title: "Queue Wire \u2014 Pikku", description: "Hand slow work to a queue worker: a function adds a job, a worker runs the same Pikku function with retries, progress and signed identity, on BullMQ, pg-boss, NATS, SQS or Cloudflare Queues.", path: '/wires/queue' }),
  component: Page,
})

import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/cron'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/cron')({
  head: () => pageHead({ title: "Scheduled Tasks Wire \u2014 Pikku", description: "Give a Pikku function a time of day: a five-field cron line, a name and a function, run in process or by BullMQ, pg-boss, NATS, Lambda, Azure or Cloudflare, with middleware, skip and run history.", path: '/wires/cron' }),
  component: Page,
})

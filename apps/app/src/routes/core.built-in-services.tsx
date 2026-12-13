import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/built-in-services'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/built-in-services')({
  head: () => pageHead({ title: "Built-in services in Pikku: the keys Pikku looks up by name", description: "logger, secrets, queueService, emailService, content and the other services Pikku knows by name, with the implementations that ship for each: in memory while you build, then BullMQ, pg-boss, NATS, SQS, S3, Redis, MongoDB or your database.", path: '/core/built-in-services' }),
  component: Page,
})

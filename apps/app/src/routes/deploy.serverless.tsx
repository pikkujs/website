import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/deploy/serverless'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/deploy/serverless')({
  head: () => pageHead({ title: "Deploy to AWS Lambda", description: "Pikku writes one serverless.yml and a bundle per Lambda: HTTP API routes, SQS queues, EventBridge schedules and WebSockets. You deploy it with the Serverless Framework. In beta.", path: '/deploy/serverless' }),
  component: Page,
})

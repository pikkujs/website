import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/deploy/cloudflare'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/deploy/cloudflare')({
  head: () => pageHead({ title: "Deploy to Cloudflare Workers", description: "Pikku cuts your API into units by the services they use and deploys each as its own Cloudflare Worker, creating its queues, cron triggers, D1 and R2.", path: '/deploy/cloudflare' }),
  component: Page,
})

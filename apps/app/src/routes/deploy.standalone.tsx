import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/deploy/standalone'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/deploy/standalone')({
  head: () => pageHead({ title: "Standalone Deploy: One Binary", description: "Compile your Pikku API, your built web app and its database support into one Bun executable you copy to a machine and run. No cloud account needed.", path: '/deploy/standalone' }),
  component: Page,
})

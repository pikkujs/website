import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/deploy/azure'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/deploy/azure')({
  head: () => pageHead({ title: "Deploy to Azure Functions", description: "Pikku writes Azure Functions v4 code with HTTP, Storage Queue and timer triggers registered in code, plus host.json and local.settings.json. In beta.", path: '/deploy/azure' }),
  component: Page,
})

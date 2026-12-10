import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/secrets'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/secrets')({
  head: () => pageHead({ title: "Secrets and variables in Pikku: typed, wrapped, out of your functions", description: "Declare secrets, variables and credentials in code. Secret values stay in a secret store, come back wrapped so they log as [secret], are read only in service factories and middleware, and never reach a function body.", path: '/core/secrets' }),
  component: Page,
})

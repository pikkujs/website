import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/security'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/security')({
  head: () => pageHead({ title: "Permissions — Pikku", description: "How Pikku checks a call before your code runs: rate limits, middleware, sessions, scopes, feature flags, validation and permissions, in the order the runner applies them.", path: '/core/security' }),
  component: Page,
})

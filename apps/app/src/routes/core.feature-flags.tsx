import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/feature-flags'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/feature-flags')({
  head: () => pageHead({ title: 'Pikku feature flags: rollouts, overrides and kill switches', description: 'Feature flags in Pikku: declare a flag, put it on a function, roll it out by percentage with overrides per account, read it in React, and keep flags in your database or another service.', path: '/core/feature-flags' }),
  component: Page,
})

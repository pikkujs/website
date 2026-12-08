import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/better-auth'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/better-auth')({
  head: () => pageHead({ title: "Better Auth — Pikku", description: "Set up sign-in with Better Auth in Pikku: one exported config, and the CLI writes the auth routes, the session middleware and the secret.", path: '/core/better-auth' }),
  component: Page,
})

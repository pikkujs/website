import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/deploy/existing-app'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/deploy/existing-app')({
  head: () => pageHead({ title: 'Add Pikku to an existing app: Express, Fastify, Bun, Next.js, TanStack Start', description: 'Serve Pikku routes from an Express or Fastify server you already run, behind any fetch handler such as Bun, inside Next.js, or call them from TanStack Start loaders.', path: '/deploy/existing-app' }),
  component: Page,
})

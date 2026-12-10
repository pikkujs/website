import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/safety-net'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/safety-net')({
  head: () => pageHead({ title: "Pikku's safety net: what the build catches before anything runs", description: "Pikku checks every function and wiring when it builds: open routes on functions that need a session, undeclared scopes, route and input mismatches, changed contracts. Declared tables become SQL migrations you commit, and drops need approval twice.", path: '/core/safety-net' }),
  component: Page,
})

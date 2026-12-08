import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/extend/security'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/extend/security')({
  head: () => pageHead({ title: 'Addon security in Pikku: what the wiring limits, and what it does not', description: 'The wiring decides the session and scopes every call into an addon needs, what your apps may reach, and which secrets, credentials and files it gets. An in-process addon is not sandboxed; run untrusted code as a remote addon.', path: '/extend/security' }),
  component: Page,
})

import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/extend/overview'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/extend/')({
  head: () => pageHead({ title: 'Addons in Pikku: packages of functions, wired in under a name', description: 'An addon is a package of Pikku functions with the services and secrets they need. Wire it under a name to connect a service, reuse part of your own app, limit what it reaches, or call one running on its own server.', path: '/extend' }),
  component: Page,
})

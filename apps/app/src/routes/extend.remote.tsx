import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/extend/remote'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/extend/remote')({
  head: () => pageHead({ title: 'Remote addons in Pikku: call an addon on its own server', description: "wireRemoteAddon keeps an addon's typed contract in your app and sends each call to its own server with a bearer token you name, a deadline, and only the functions it published remotely.", path: '/extend/remote' }),
  component: Page,
})

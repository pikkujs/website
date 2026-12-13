import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/extend/reuse'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/extend/reuse')({
  head: () => pageHead({ title: 'Your own Pikku addons: package part of your app and wire it twice', description: 'Scaffold an addon with pikku new addon, write ordinary functions, declare the secrets it reads and the addons it calls, and wire it into any app under the name that app chooses.', path: '/extend/reuse' }),
  component: Page,
})

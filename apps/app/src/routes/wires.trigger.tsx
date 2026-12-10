import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/trigger'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/trigger')({
  head: () => pageHead({ title: "Trigger Wire — Pikku", description: "Run a Pikku function when something outside your app happens: a source that holds a subscription open, or a signed webhook that is queued, fires a trigger by name.", path: '/wires/trigger' }),
  component: Page,
})

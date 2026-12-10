import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/gateway'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/gateway')({
  head: () => pageHead({ title: "Gateway Wire — Pikku", description: "Answer people in Slack, a web chat or any messaging platform with one Pikku function: an adapter turns each message into one shape, and the reply goes back the way it came.", path: '/wires/gateway' }),
  component: Page,
})

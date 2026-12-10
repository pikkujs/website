import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/websocket'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/websocket')({
  head: () => pageHead({ title: "Realtime and WebSockets — Pikku", description: "Push changes to every open page: a subscribe function decides who may follow a topic, any function publishes to it, and listeners hear it over a WebSocket channel or server-sent events.", path: '/wires/websocket' }),
  component: Page,
})

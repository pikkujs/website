import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/cli'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/cli')({
  head: () => pageHead({ title: "CLI Wire — Pikku", description: "Turn Pikku functions into a command-line program: arguments and flags become typed input, help is generated, and a renderer prints the result, run locally or on a server over a WebSocket.", path: '/wires/cli' }),
  component: Page,
})

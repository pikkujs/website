import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/rpc'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/rpc')({
  head: () => pageHead({ title: "RPC Wire — Pikku", description: "Call one Pikku function from another by name, from another deployment, or from your app through a generated, typed client, with the caller's session and the callee's own checks.", path: '/wires/rpc' }),
  component: Page,
})

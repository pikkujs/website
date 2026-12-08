import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/sdks'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/clients/sdks')({
  head: () => pageHead({ title: 'Pikku typed SDKs: clients generated from your functions', description: 'pikku all writes typed clients for HTTP routes, RPC, React Query, WebSocket channels, workflows and agents, so a wrong function name or input fails to compile. Queue producers are typed on the server; events and SSE payloads are not typed.', path: '/clients/sdks' }),
  component: Page,
})

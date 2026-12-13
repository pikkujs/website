import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/extend/connectors'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/extend/connectors')({
  head: () => pageHead({ title: 'Pikku connectors: Stripe, SendGrid and any OpenAPI spec as typed functions', description: 'Add a ready-made addon such as Stripe with one command, or generate one from an OpenAPI spec. Its calls become typed functions in your app, behind your scopes, reading only the keys it declared.', path: '/extend/connectors' }),
  component: Page,
})

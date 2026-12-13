import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/webhooks'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/webhooks')({
  head: () => pageHead({ title: 'Webhooks in Pikku: take them in through a queue, send your own signed', description: 'Webhook sources check the signature, queue each event and answer at once, and run your trigger from the queue. Outgoing webhooks are typed by event, signed with HMAC-SHA256, retried by a queue, and kept off private hosts unless you list them.', path: '/core/webhooks' }),
  component: Page,
})

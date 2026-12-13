import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/errors'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/errors')({
  head: () => pageHead({ title: 'Pikku errors: statuses, your own error classes and what each caller sees', description: 'Errors in Pikku: throw a class and the caller gets its status. The built-in classes, addError for your own, which details reach the client, and how HTTP, WebSockets, MCP, queues and workflows answer.', path: '/core/errors' }),
  component: Page,
})

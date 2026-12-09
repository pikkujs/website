import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/middleware'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/middleware')({
  head: () => pageHead({ title: 'Pikku middleware: the onion, priority, tags, channels and agents', description: 'Middleware in Pikku: code around a function on the way in and out, on one function, a route pattern, a tag or every call, ordered by scope and priority, plus channel and agent middleware.', path: '/core/middleware' }),
  component: Page,
})

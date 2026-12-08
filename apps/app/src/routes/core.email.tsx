import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/email'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/email')({
  head: () => pageHead({ title: 'Pikku email: templates, typed rendering and one send', description: 'Write emails as HTML templates with per-language copy and a theme, compile them into a typed renderer with pikku emails generate, and send from any function. Logged in development; plug in your own provider for production.', path: '/core/email' }),
  component: Page,
})

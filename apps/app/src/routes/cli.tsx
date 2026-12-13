import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/cli'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/cli')({
  head: () => pageHead({ title: 'CLI reference', description: 'Every pikku command and flag, with its type, default and description, generated from the published CLI, and the shop template’s own examples.', path: '/cli' }),
  component: Page,
})

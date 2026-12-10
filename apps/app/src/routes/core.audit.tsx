import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/audit'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/audit')({
  head: () => pageHead({ title: 'Audit in Pikku: audit: true and a trail you can read back', description: 'Mark a function audit: true and the events it writes are kept with the caller, the function and the trace, best effort or before the function goes on. Read the trail back by type, user and time.', path: '/core/audit' }),
  component: Page,
})

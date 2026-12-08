import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/translations'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/clients/translations')({
  head: () => pageHead({ title: 'Pikku translations: typed messages and the i18n CLI', description: 'Every word a person reads is a message with a key: text typed into the UI does not compile, and pikku i18n adds, checks and validates every language.', path: '/clients/translations' }),
  component: Page,
})

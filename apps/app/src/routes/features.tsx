import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/features'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/features')({
  head: () => pageHead({ title: "Features", description: "Everything Pikku gives you in one list: functions, what Pikku runs for you, addons, database, apps, every way to call them, security and testing, and where to ship.", path: '/features' }),
  component: Page,
})

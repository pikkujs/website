import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/virtual-users'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/virtual-users')({
  head: () => pageHead({ title: "Virtual users in Pikku: an LLM uses your app and reports what broke", description: "Declare the people your app is for. Pikku signs one in, lets an LLM work your exposed API in character towards their goals, and reports server errors and successes that should have been refused.", path: '/core/virtual-users' }),
  component: Page,
})

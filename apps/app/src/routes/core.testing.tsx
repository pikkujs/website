import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/testing'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/testing')({
  head: () => pageHead({ title: "Testing in Pikku: features, scenarios and steps", description: "Pikku scenarios drive your running app as signed-in virtual users. Declare steps once with a binding per surface, then run the same story over the API with --run default or in a real browser with --run browser.", path: '/core/testing' }),
  component: Page,
})

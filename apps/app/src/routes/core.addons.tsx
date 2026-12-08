import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/addons'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/addons')({
  head: () => pageHead({ title: "Addons in Pikku: other people’s functions, wired in under your rules", description: "An addon is a package of Pikku functions, services and declared secrets. Wire it under a name and call its functions as name:function, typed, behind your scopes, reading only the secrets it declared. Or run it on its own server.", path: '/core/addons' }),
  component: Page,
})

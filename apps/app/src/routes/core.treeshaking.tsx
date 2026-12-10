import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/treeshaking'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/treeshaking')({
  head: () => pageHead({ title: "Tree-shaking and targeted deploys in Pikku", description: "Pikku reads which services each function uses. Backends filter which functions a build carries, and pikku deploy cuts them into units by the services they share, one per function, or one for all.", path: '/core/treeshaking' }),
  component: Page,
})

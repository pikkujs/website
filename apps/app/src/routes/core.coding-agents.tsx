import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/coding-agents'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/coding-agents')({
  head: () => pageHead({ title: 'Pikku for coding agents: skills, meta, graph and a changes queue', description: 'Coding agents learn Pikku from skills that ship with the CLI, read your project with pikku meta and pikku graph, and work from a changes queue that closes only when the build passes.', path: '/core/coding-agents' }),
  component: Page,
})

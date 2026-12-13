import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/workflow'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/workflow')({
  head: () => pageHead({ title: "Workflows — Pikku", description: "Durable workflows in TypeScript. Each step is one of your functions and its result is stored, so a run that crashes replays without redoing finished steps, with retries, sleep, approvals and undo.", path: '/wires/workflow' }),
  component: Page,
})

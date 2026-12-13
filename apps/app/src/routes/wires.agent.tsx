import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/agent'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/agent')({
  head: () => pageHead({ title: "AI agents — Pikku", description: "AI agents in TypeScript that use your existing functions as tools. Every tool call runs through the same auth, scopes, validation and permissions, with memory, streaming, approvals, sub-agents and scoring.", path: '/wires/agent' }),
  component: Page,
})

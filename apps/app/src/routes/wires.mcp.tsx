import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/mcp'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/mcp')({
  head: () => pageHead({ title: "MCP Wire — Pikku", description: "Offer your Pikku functions to AI clients over the Model Context Protocol as tools, resources and prompts, checked exactly like every other call.", path: '/wires/mcp' }),
  component: Page,
})

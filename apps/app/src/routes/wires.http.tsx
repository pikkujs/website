import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/wires/http'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/wires/http')({
  head: () => pageHead({ title: "HTTP Wire — Pikku", description: "Give a Pikku function a method and a route: path, query and body become one typed input, it runs through the same checks as every call, and the result goes back as JSON.", path: '/wires/http' }),
  component: Page,
})

import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/scopes'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/scopes')({
  head: () => pageHead({ title: "Scopes and roles — Pikku", description: "Declare scopes in code, bundle them into roles, grant them to users, and let Pikku functions require them.", path: '/core/scopes' }),
  component: Page,
})

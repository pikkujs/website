import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/database'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/database')({
  head: () => pageHead({ title: "Database in Pikku: tables, migrations, types and personal data", description: "Declare tables with defineTables, let pikku db generate write the SQL, query them with typed Kysely, and mark personal data and secrets so the build catches them in logs. Every pikku db command, on SQLite, Postgres or MySQL.", path: '/core/database' }),
  component: Page,
})

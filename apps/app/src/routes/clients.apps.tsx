import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/apps'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/clients/apps')({
  head: () => pageHead({ title: 'Pikku apps: web, desktop and mobile on typed functions', description: 'Expose a function and Pikku generates the typed client your Vite and React app calls. Package the same app for desktop and mobile with Tauri, or ship it inside one standalone Bun binary with the API.', path: '/clients/apps' }),
  component: Page,
})

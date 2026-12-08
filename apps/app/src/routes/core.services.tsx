import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/services'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/services')({
  head: () => pageHead({ title: "Services in Pikku: you build them, functions name them", description: "Two factories you write build Pikku services: shared ones once at start, per-call ones only when a function needs them. Functions destructure what they use, never see the secret store, and per-call services are closed after each call.", path: '/core/services' }),
  component: Page,
})

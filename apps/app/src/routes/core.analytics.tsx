import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/analytics'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/analytics')({
  head: () => pageHead({ title: 'Pikku analytics and telemetry: typed events, consent and OpenTelemetry', description: 'Declare analytics events, record them from any function, resolve identity and consent from cookies, send them to your own sinks, and export traces, logs and metrics over OTLP.', path: '/core/analytics' }),
  component: Page,
})

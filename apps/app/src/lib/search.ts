import { source, blogSource } from '@/lib/source'

/** Compact search index: [url, title, description, [[headingId, headingText], ...]] per page.
 *  Titles, descriptions and headings only (about 0.3 MB), not full text: the palette finds pages and sections. */
export type SearchRow = [url: string, title: string, description: string, headings: [string, string][]]

// Marketing pages are not in the content tree; list the ones worth finding.
const SITE_PAGES: SearchRow[] = [
  ['/getting-started', 'Getting started', 'Create a project, run pikku dev, deploy', []],
  ['/features', 'Features', 'Every feature, with what each one does', []],
  ['/benchmarks', 'Benchmarks', 'Express, Fastify, uWS and in-process fetch compared', []],
  ['/api', 'API reference', 'Every export, CLI command and flag, and pikku.config.json key', [['cli', 'CLI commands and flags'], ['config', 'pikku.config.json keys']]],
  ['/addons', 'Addon search', 'Ready-made addons, and connectors generated from OpenAPI specs', []],
  ['/core/function', 'Pikku functions', 'One function, many ways in', []],
  ['/core/database', 'Database', 'Tables, migrations, pikku db commands, personal data', []],
  ['/core/services', 'Services', 'pikkuServices and pikkuWireServices', []],
  ['/core/security', 'Sessions and permissions', 'One security API, every transport', []],
  ['/core/secrets', 'Secrets and variables', 'Typed config with Zod', []],
  ['/core/versioning', 'Versioning and contracts', 'Contract hashes and safe evolution', []],
  ['/core/treeshaking', 'Tree-shaking', 'Same codebase, any deployment', []],
  ['/extend', 'Addons', 'Packages of functions, wired in under a name', []],
  ['/extend/connectors', 'Connectors', 'Stripe, SendGrid and OpenAPI specs as typed functions', []],
  ['/extend/reuse', 'Your own addons', 'Package part of your app and wire it twice', []],
  ['/extend/security', 'Addon security', 'What the wiring limits, and what it does not', []],
  ['/extend/remote', 'Remote addons', 'Call an addon running on its own server', []],
  ['/core/scorers', 'Scorers and judges', 'Grade agent answers with code or a model', []],
  ['/core/built-in-services', 'Built-in services', 'Every service interface Pikku ships', []],
  ['/core/webhooks', 'Webhooks', 'Receive signed webhooks through a queue, and send your own', []],
  ['/core/audit', 'Audit', 'audit: true, the audit log and where events are kept', []],
  ['/deploy/existing-app', 'Add to an existing app', 'Express, Fastify, Bun, Next.js and TanStack Start', []],
  ['/core/files', 'Files', 'Uploads, signed URLs, buckets, S3 and Backblaze B2', []],
  ['/core/analytics', 'Analytics and telemetry', 'Typed events, consent, sinks and OpenTelemetry', []],
  ['/clients/translations', 'Translations', 'Typed messages and the pikku i18n commands', []],
  ['/core/coding-agents', 'Coding agents', 'pikku skills, meta, graph, changes and knowledge', []],
  ['/core/errors', 'Errors', 'PikkuError, addError, status codes and what each caller sees', []],
  ['/core/middleware', 'Middleware', 'The onion, priority, tags, channel and agent middleware', []],
  ['/core/feature-flags', 'Feature flags', 'defineFeatureFlags, rollouts, overrides and GET /feature-flags', []],
]

async function rows(src: typeof source, includeHeadings: boolean): Promise<SearchRow[]> {
  const out: SearchRow[] = []
  for (const page of src.getPages()) {
    const d = page.data as any
    let headings: [string, string][] = []
    if (includeHeadings && typeof d.load === 'function') {
      const loaded = await d.load()
      headings = (loaded.structuredData?.headings ?? []).map((h: { id: string; content: string }) => [h.id, h.content] as [string, string])
    }
    out.push([page.url, d.title ?? page.url, d.description ?? '', headings])
  }
  return out
}

export async function buildSearchIndex(): Promise<SearchRow[]> {
  return [...SITE_PAGES, ...(await rows(source, true)), ...(await rows(blogSource as any, false))]
}

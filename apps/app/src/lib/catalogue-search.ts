/* The one search over both catalogues: ready addons and connectors (OpenAPI specs). Pure functions, so the
   page only decides what to draw. */
import { labelOf, type AddonRow } from '@/lib/catalogue'

export type SpecRow = {
  name: string; title?: string; provider?: string; categories?: string[]; logo?: string; operations?: number
  auth?: string[]; apiStatus?: string; pricingModel?: string; freeTier?: boolean
  /** Slug of the ready addon for the same API. */
  addon?: string
}

/* The two catalogues named the same things differently; one vocabulary lets one filter cover both. */
const CATEGORY_ALIAS: Record<string, string> = {
  messaging: 'communication', customer_relation: 'crm', payment: 'payments', financial: 'payments', machine_learning: 'ai',
  developer_tools: 'devops', hosting: 'infrastructure',
}
export const categoryKey = (c: string) => CATEGORY_ALIAS[c] ?? c
export const categoryLabel = (c: string) => (c === 'devops' ? 'Developer tools' : c === 'payments' ? 'Payments and finance' : labelOf(c))

export type Entry<T> = {
  row: T
  title: string
  categories: string[]
  provider?: string
  /** What a reader would type as the name: title first, then identifiers. */
  names: string[]
  /** Everything searchable. */
  text: string
}

const norm = (s: string) => s.toLowerCase().replace(/[-_]+/g, ' ').trim()

const entry = <T,>(row: T, title: string, categories: string[], provider: string | undefined, names: string[], extra: (string | null | undefined)[]): Entry<T> => {
  const n = [title, ...names].map(norm)
  return { row, title, categories, provider, names: n, text: [...n, ...[...extra, provider, ...categories.map(categoryLabel)].filter(Boolean).map((s) => norm(s!))].join('\n') }
}

export const addonEntries = (rows: AddonRow[]) =>
  rows
    .map((a) => entry(a, a.title, [categoryKey(a.category)], a.provider, [a.slug], [a.name, a.description, ...(a.specs ?? []).flatMap((s) => [s.name, s.title])]))
    .sort((a, b) => a.title.localeCompare(b.title))

export const specEntries = (rows: SpecRow[]) =>
  rows.map((s) => entry(s, s.title || s.name, [...new Set((s.categories ?? []).map(categoryKey))], s.provider, [s.name, s.name.split(':').pop()!], []))

/** 0 is the best match; null is no match. Every word typed has to appear somewhere. */
export function score(e: Entry<unknown>, query: string): number | null {
  const q = norm(query)
  if (!q) return 0
  if (!q.split(/\s+/).every((word) => e.text.includes(word))) return null
  if (e.names.includes(q)) return 0
  if (e.names.some((n) => n.startsWith(q))) return 1
  if (e.names.some((n) => n.split(/[\s.:]+/).some((w) => w.startsWith(q)))) return 2
  if (e.names.some((n) => n.includes(q)) || e.provider?.includes(q)) return 3
  return 4
}

/** Matches, best first; ties keep the order they came in. */
export function search<T>(entries: Entry<T>[], query: string): Entry<T>[] {
  if (!query.trim()) return entries
  const hits: [number, Entry<T>][] = []
  for (const e of entries) {
    const s = score(e, query)
    if (s !== null) hits.push([s, e])
  }
  return hits.sort((a, b) => a[0] - b[0]).map(([, e]) => e)
}

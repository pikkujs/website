import history from '@/data/api-history.json'

/* Written by `bun run sync-api-history`. Keys: `<app|addon>:<door>/<name>` for
   exports, `cli:<command path>` and `cli:<command path> --flag` for the CLI
   (`cli:--flag` for a global flag). */
interface History {
  starts: { api: string | null; cli: string | null }
  items: Record<string, { since: string; removed?: string }>
}
const HISTORY = history as unknown as History

/**
 * The release an item first appeared in, or undefined when the history cannot
 * say: an item present in the oldest release we could read may be older than
 * that, so it gets no "since" rather than a wrong one.
 */
export const sinceOf = (key: string): string | undefined => {
  const item = HISTORY.items[key]
  if (!item || item.removed) return undefined
  const start = key.startsWith('cli:') ? HISTORY.starts.cli : HISTORY.starts.api
  return item.since === start ? undefined : item.since
}

import snippets from '@/data/snippets.json'
import snippetsMeta from '@/data/snippets-meta.json'

/*
 * The shop template's own commands, found for each CLI command. Nothing here is
 * written by hand: every terminal snippet (a package.json script named in
 * scripts/config-snippets.json with `"as": "terminal"`) is read, and a line
 * that runs `pikku <command> ...` counts as an example of the longest command
 * name it starts with. Re-syncing the snippets (npm run sync-snippets) or the
 * CLI (npm run sync-api-surface) updates the page with no edit here.
 */

type SnippetKey = keyof typeof snippets
const sources = (snippetsMeta as { sources: Record<string, { lang?: string }> }).sources

/** The words of a `pikku` call on one line, or null when the line runs something else. */
const pikkuWords = (line: string): string[] | null => {
  // `cd packages/crm && pikku db export`, `FOO=1 pikku dev`, `bunx --bun pikku all`
  const last = line.split(/&&|;/).pop()!.trim()
  const words = last.split(/\s+/).filter((word) => !/^[A-Z_][A-Z0-9_]*=/.test(word))
  const at = words[0] === 'bunx' ? words.findIndex((word) => word === 'pikku') : words[0] === 'pikku' ? 0 : -1
  if (at < 0) return null
  const rest = words.slice(at + 1)
  const end = rest.findIndex((word) => word.startsWith('-'))
  return end < 0 ? rest : rest.slice(0, end)
}

/**
 * Up to `limit` snippet keys per command name. A one-line snippet that is only
 * this command comes first, then the shortest.
 */
export const examplesFor = (commandNames: string[], limit = 3): Map<string, SnippetKey[]> => {
  const known = new Set(commandNames)
  const found = new Map<string, { key: SnippetKey; score: number }[]>()
  for (const key of Object.keys(snippets) as SnippetKey[]) {
    if (sources[key]?.lang !== 'shell') continue
    const text = snippets[key]
    const lines = text.split('\n')
    const named = new Set<string>()
    for (const line of lines) {
      const words = pikkuWords(line)
      if (!words) continue
      // bare `pikku` runs `pikku all`
      let name = words.length === 0 ? 'all' : null
      for (let n = words.length; n > 0 && !name; n--) {
        const candidate = words.slice(0, n).join(' ')
        if (known.has(candidate)) name = candidate
      }
      if (name) named.add(name)
    }
    for (const name of named) {
      const score = (lines.length === 1 ? 0 : 1000) + (named.size === 1 ? 0 : 500) + text.length
      found.set(name, [...(found.get(name) ?? []), { key, score }])
    }
  }
  const out = new Map<string, SnippetKey[]>()
  for (const [name, list] of found) {
    const seen = new Set<string>()
    const keys = list
      .sort((a, b) => a.score - b.score)
      .filter(({ key }) => {
        const text = snippets[key]
        if (seen.has(text)) return false
        seen.add(text)
        return true
      })
      .slice(0, limit)
      .map(({ key }) => key)
    out.set(name, keys)
  }
  return out
}

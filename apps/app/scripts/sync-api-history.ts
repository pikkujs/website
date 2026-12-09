/**
 * Builds src/data/api-history.json: for every item the /api and /cli pages
 * list, the first published @pikku/cli that had it (`since`) and, when a later
 * release dropped it, the first release that no longer does (`removed`).
 *
 * Run via:  bun run sync-api-history
 *
 * Each published @pikku/cli version is fetched with `npm pack` (the tarball
 * already carries surface.json and the CLI command table; nothing needs
 * installing) and only those two files are kept. Everything lives outside the
 * repo, in a scratch cache keyed by version, so a rerun fetches only versions
 * published since the last one. Override with PIKKU_HISTORY_CACHE=<dir>.
 *
 * Two data sources, each with its own starting point:
 *   api  surface.json            app and addon exports (shipped from some 0.12.x)
 *   cli  pikku-cli-wirings-meta  commands and flags (shipped much earlier)
 * Items present in the first version of a source have an unknown true start,
 * so the history records that version as the source's `start` and omits
 * `since` for them in the pages (see src/lib/api-history.ts).
 *
 * Config keys are NOT covered: the config type is not in the published
 * package, so it would need the pikku monorepo checked out at every release.
 * There is no `deprecated` field: surface.json carries no deprecation data.
 */

import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const run = promisify(execFile)
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CACHE =
  process.env.PIKKU_HISTORY_CACHE ??
  '/private/tmp/claude-501/-Users-yasser/8b5cdd79-031f-41d8-9c0d-ff8f7b677a8b/scratchpad/api-history-cache'
const OUT = resolve(root, 'src/data/api-history.json')
const PARALLEL = 4

const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const cmp = (a: string, b: string) => {
  const pa = a.split(/[.-]/).map((part) => (/^\d+$/.test(part) ? Number(part) : -1))
  const pb = b.split(/[.-]/).map((part) => (/^\d+$/.test(part) ? Number(part) : -1))
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0)
    if (d) return d
  }
  return 0
}

// ── keys ───────────────────────────────────────────────────

/** Same identity the /api explorer uses for a row: `<door>/<name>`, per entry point. */
const apiKeys = (surface: any): string[] =>
  (surface.entryPoints ?? []).flatMap((entry: any) =>
    entry.leaves.flatMap((leaf: any) =>
      leaf.symbols
        .filter((symbol: any) => symbol.kind !== 'type' && symbol.kind !== 'interface')
        .map((symbol: any) => `${entry.id}:${leaf.name}/${symbol.name}`)
    )
  )

/** Mirrors scripts/lib/api-reference.mjs: a command is listed when it is a leaf or takes flags/args. */
const cliKeys = (meta: any): string[] => {
  const program = meta.programs?.pikku
  if (!program) return []
  const keys: string[] = []
  const walk = (path: string[], command: any) => {
    const subs = Object.entries<any>(command.subcommands ?? {}).filter(([, sub]) => !sub.hidden)
    const options = Object.keys(command.options ?? {})
    if (subs.length === 0 || options.length > 0 || (command.positionals ?? []).length > 0) {
      keys.push(`cli:${path.join(' ')}`)
      for (const name of options) keys.push(`cli:${path.join(' ')} --${kebab(name)}`)
    }
    for (const [name, sub] of subs) walk([...path, name], sub)
  }
  for (const [name, command] of Object.entries<any>(program.commands ?? {})) {
    if (!command.hidden) walk([name], command)
  }
  for (const name of Object.keys(program.options ?? {})) keys.push(`cli:--${kebab(name)}`)
  return keys
}

// ── fetching ───────────────────────────────────────────────

type Entry = { version: string; api: string[] | null; cli: string[] | null }

const fetchVersion = async (version: string): Promise<Entry> => {
  const dir = join(CACHE, version)
  const done = join(dir, 'done')
  if (!existsSync(done)) {
    mkdirSync(dir, { recursive: true })
    await run('npm', ['pack', `@pikku/cli@${version}`, '--silent', '--pack-destination', dir], {
      cwd: dir,
    })
    const tgz = join(dir, `pikku-cli-${version}.tgz`)
    // Either file may be absent in an old release; tar exits non-zero on a missing member.
    await run(
      'tar',
      ['xzf', tgz, '-C', dir, '--strip-components=1', 'package/surface.json', 'package/dist/.pikku/cli/pikku-cli-wirings-meta.gen.json'],
      { cwd: dir }
    ).catch(async () => {
      for (const file of ['package/surface.json', 'package/dist/.pikku/cli/pikku-cli-wirings-meta.gen.json']) {
        await run('tar', ['xzf', tgz, '-C', dir, '--strip-components=1', file], { cwd: dir }).catch(() => {})
      }
    })
    await run('rm', ['-f', tgz])
    writeFileSync(done, '')
  }
  const read = (file: string) => {
    const path = join(dir, file)
    return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null
  }
  const surface = read('surface.json')
  const meta = read('dist/.pikku/cli/pikku-cli-wirings-meta.gen.json')
  return { version, api: surface ? apiKeys(surface) : null, cli: meta ? cliKeys(meta) : null }
}

const pool = async <T, R>(items: T[], size: number, fn: (item: T) => Promise<R>) => {
  const results: R[] = new Array(items.length)
  let next = 0
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (next < items.length) {
        const at = next++
        for (let attempt = 1; ; attempt++) {
          try {
            results[at] = await fn(items[at])
            break
          } catch (error) {
            if (attempt === 3) throw error
          }
        }
        process.stdout.write('.')
      }
    })
  )
  process.stdout.write('\n')
  return results
}

// ── main ───────────────────────────────────────────────────

mkdirSync(CACHE, { recursive: true })
const { stdout } = await run('npm', ['view', '@pikku/cli', 'versions', '--json'])
const published = (JSON.parse(stdout) as string[]).filter((v) => !v.includes('-')).sort(cmp)
// Floor: the history starts at the first release of the minor line BEFORE the latest one (latest 0.12.x -> from
// 0.11.0; once 0.13 ships -> from 0.12.0). Anything older is not shown and not fetched. Items already present at
// the floor get no "since", like any item present in the first version we read. HISTORY_MINORS_BACK overrides.
const MINORS_BACK = Number(process.env.HISTORY_MINORS_BACK ?? 1)
const [maj, min] = published[published.length - 1].split('.').map(Number)
const floor = `${maj}.${Math.max(0, min - MINORS_BACK)}.0`
const versions = published.filter((v) => cmp(v, floor) >= 0)
console.log(`[api-history] floor ${floor}: ${published.length - versions.length} older versions ignored`)
const cached = versions.filter((v) => existsSync(join(CACHE, v, 'done'))).length
console.log(`[api-history] ${versions.length} stable versions, ${cached} cached, ${versions.length - cached} to fetch`)

const entries = await pool(versions, PARALLEL, fetchVersion)

const build = (source: 'api' | 'cli') => {
  const have = entries.filter((entry) => entry[source])
  const start = have[0]?.version ?? null
  const items = new Map<string, { since: string; removed?: string }>()
  have.forEach((entry, index) => {
    const present = new Set(entry[source])
    const previous = new Set(index > 0 ? have[index - 1][source]! : [])
    for (const key of present) {
      const item = items.get(key)
      if (!item) items.set(key, { since: entry.version })
      else if (item.removed) {
        // Came back after a gap: the current run is what the pages describe.
        items.set(key, { since: entry.version })
      }
    }
    for (const key of previous) {
      const item = items.get(key)
      if (!present.has(key) && item && !item.removed) item.removed = entry.version
    }
  })
  return { start, versions: have.length, items }
}

const api = build('api')
const cli = build('cli')
const latest = versions[versions.length - 1]
const items: Record<string, { since: string; removed?: string }> = {}
for (const [key, value] of [...api.items, ...cli.items].sort(([a], [b]) => a.localeCompare(b))) {
  items[key] = value
}
const lines = Object.entries(items).map(([key, value]) => `  ${JSON.stringify(key)}: ${JSON.stringify(value)}`)
const text =
  `{\n "latest": ${JSON.stringify(latest)},\n` +
  ` "starts": ${JSON.stringify({ api: api.start, cli: cli.start })},\n` +
  ` "versionsRead": ${JSON.stringify({ api: api.versions, cli: cli.versions, published: versions.length })},\n` +
  ` "items": {\n${lines.join(',\n')}\n }\n}\n`
writeFileSync(OUT, text)

const removed = Object.values(items).filter((item) => item.removed).length
console.log(
  `[api-history] ${versions.length} versions published; surface.json in ${api.versions} (from ${api.start}), ` +
    `CLI command table in ${cli.versions} (from ${cli.start}).`
)
console.log(`[api-history] ${Object.keys(items).length} items, ${removed} removed -> ${OUT}`)

/**
 * Build gate: the site must not describe a CLI that is not the one people get.
 *
 *  (a) src/data/cli-reference.json is for the newest published @pikku/cli.
 *  (b) every `pikku <command> --flag` the site shows exists in that reference.
 *  (c) the shop template (.template-online-shop) pins @pikku/core and
 *      @pikku/cli at the newest published versions.
 *  (d) nothing the site mentions is marked removed in src/data/api-history.json.
 *  (e) config keys the snippets show exist in the pikku config type (only when
 *      the pikku-main checkout is present; skipped with a warning otherwise).
 *
 * Run via:  bun run check-cli   (chained into `bun run build`)
 * Offline:  PIKKU_SKIP_CLI_CHECK=1 turns every failure into a warning.
 */

import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
// @ts-ignore plain .mjs shared with the sync script
import { buildConfigEntry, resolvePikkuSource } from './lib/api-reference.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repo = resolve(root, '../..')
const SKIP = process.env.PIKKU_SKIP_CLI_CHECK === '1'
const errors: string[] = []
const warnings: string[] = []
const fail = (message: string) => (SKIP ? warnings : errors).push(message)
const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8'))

const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const parse = (v: string) => (v.match(/\d+\.\d+\.\d+/)?.[0] ?? '0.0.0').split('.').map(Number)
const older = (a: string, b: string) => {
  const [pa, pb] = [parse(a), parse(b)]
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] < pb[i]
  return false
}
const npmLatest = (name: string): string | null => {
  try {
    return execFileSync('npm', ['view', name, 'version'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 30000 }).trim()
  } catch {
    return null
  }
}

const reference = readJson(resolve(root, 'src/data/cli-reference.json'))
const history = readJson(resolve(root, 'src/data/api-history.json'))

// ── (a) reference is current ───────────────────────────────

const latestCli = npmLatest('@pikku/cli')
if (!latestCli) {
  fail('Could not reach npm to read the latest @pikku/cli. Offline? Rerun with PIKKU_SKIP_CLI_CHECK=1 to downgrade this to a warning.')
} else if (older(reference.version, latestCli)) {
  fail(
    `src/data/cli-reference.json is for @pikku/cli ${reference.version}, but ${latestCli} is published.\n` +
      '  Fix: bun run sync-api-surface -- --latest   (then bun run sync-api-history)'
  )
}

// ── the reference as lookups ───────────────────────────────

const commands = new Map<string, Set<string>>() // path -> flag names (long and short)
const addFlags = (flags: any[]) => flags.flatMap((f) => [f.name, ...(f.short ? [f.short] : [])])
for (const group of reference.groups)
  for (const top of group.tops) for (const c of top.commands) commands.set(c.name, new Set(addFlags(c.flags)))
const globalFlags = new Set(addFlags(reference.globalFlags))
const prefixes = new Set([...commands.keys()].flatMap((path) => path.split(' ').map((_, i, a) => a.slice(0, i + 1).join(' '))))

// ── (b) what the site says ─────────────────────────────────

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
const sources = ['src/views', 'src/components']
  .flatMap((dir) => walk(resolve(root, dir)))
  .filter((file) => /\.(tsx?|json)$/.test(file))
  .map((file) => ({ file, text: readFileSync(file, 'utf8'), lines: false }))
for (const name of readdirSync(resolve(root, 'src/data')).filter((n) => /^snippets.*\.json$/.test(n))) {
  const data = readJson(resolve(root, 'src/data', name))
  for (const [id, value] of Object.entries<any>(data))
    if (typeof value === 'string') sources.push({ file: `src/data/${name}#${id}`, text: value, lines: true })
}

/** Strings a command can sit in: backtick spans and quoted strings, plus whole lines of a terminal snippet. */
const spansOf = (text: string, lines: boolean) => [
  ...[...text.matchAll(/`([^`\n]*)`/g)].map((m) => m[1]),
  ...[...text.matchAll(/(["'])((?:(?!\1)[^\n\\])*)\1/g)].map((m) => m[2]),
  ...(lines ? text.split('\n') : []),
]

const mentioned = new Map<string, Set<string>>() // history key -> where
const note = (key: string, where: string) => mentioned.set(key, (mentioned.get(key) ?? new Set()).add(where))
const problems = new Map<string, Set<string>>()
const problem = (message: string, where: string) => problems.set(message, (problems.get(message) ?? new Set()).add(where))

for (const { file, text, lines } of sources) {
  const where = file.startsWith('src/data') ? file : relative(root, file)
  for (const span of spansOf(text, lines)) {
    // Only strings that ARE a command (optionally after `&&`, `;`, `|`, env vars), not prose that mentions pikku.
    for (const segment of span.split(/&&|\|\||;|\|/)) {
      const m = /^\s*(?:[$>]\s*)?(?:[A-Z_]+=\S+\s+)*(?:(?:bunx|npx)\s+(?:--bun\s+)?)?pikku((?:\s+[^\s`'"<>{}]+)*)\s*$/.exec(segment)
      if (!m) continue
      const tokens = m[1].trim().split(/\s+/).filter(Boolean).map((t) => t.replace(/[,.:)]+$/, ''))
      let path = ''
      let i = 0
      while (i < tokens.length && /^[a-z][a-z0-9-]*$/.test(tokens[i]) && prefixes.has(path ? `${path} ${tokens[i]}` : tokens[i])) {
        path = path ? `${path} ${tokens[i]}` : tokens[i]
        i++
      }
      const known = commands.get(path)
      // More than two words after an unknown one is a sentence that starts with "pikku", not a command.
      const isProse = tokens.slice(i + 1).filter((t) => /^[A-Za-z][A-Za-z,.'’-]*$/.test(t)).length > 2
      if (!path && !isProse && tokens[0] && /^[a-z][a-z0-9-]*$/.test(tokens[0])) {
        problem(`unknown command "pikku ${tokens[0]}"`, where)
        continue
      }
      if (path && !known && !isProse && tokens[i] && /^[a-z][a-z0-9-]*$/.test(tokens[i])) {
        problem(`unknown subcommand "pikku ${path} ${tokens[i]}"`, where)
        continue
      }
      if (path) note(`cli:${path}`, where)
      for (const token of tokens.slice(i)) {
        if (!/^--?[a-zA-Z]/.test(token)) continue
        // The CLI parser takes --labelPrefix and --label-prefix alike (command-parser.ts).
        const flag = token.split('=')[0].replace(/^(--?)(.*)$/, (_, dash, name) => dash + (dash === '--' ? kebab(name) : name))
        const negated = flag.startsWith('--no-') ? `--${flag.slice(5)}` : null
        const ok = (name: string) => globalFlags.has(name) || (known ? known.has(name) : true)
        if (ok(flag) || (negated && ok(negated))) {
          if (known?.has(flag)) note(`cli:${path} ${flag}`, where)
          else if (globalFlags.has(flag)) note(`cli:${flag}`, where)
        } else problem(`unknown flag ${flag} for "pikku ${path}"`, where)
      }
    }
  }
}
for (const [message, where] of problems) {
  fail(`${message} (${[...where].slice(0, 3).join(', ')}${where.size > 3 ? `, +${where.size - 3} more` : ''})\n  Fix the site to match src/data/cli-reference.json (bunx pikku <command> --help), or sync the reference if it is stale.`)
}

// ── (d) nothing mentioned is removed ───────────────────────

for (const [key, where] of mentioned) {
  const item = history.items[key]
  if (item?.removed)
    fail(`\`${key.slice(4)}\` is mentioned but was removed in ${item.removed} (${[...where].slice(0, 3).join(', ')}).\n  Remove or replace it on the site.`)
}

// API exports dropped from the surface: any identifier of theirs the site still shows (and no live export shares) is stale.
{
  const live = new Set<string>()
  const gone = new Map<string, { key: string; removed: string }>()
  for (const [key, item] of Object.entries<any>(history.items)) {
    if (key.startsWith('cli:')) continue
    const name = key.split('/').pop()!
    if (!item.removed) live.add(name)
    else gone.set(name, { key, removed: item.removed })
  }
  /* `removed` means "left the documented surface in surface.json", which is
     not always "left the package": the template is the truth for what still
     compiles. A name the template still uses is a surface gap, so it warns;
     a name nothing uses any more is stale on the site, so it fails. */
  const templateText = (() => {
    const dir = resolve(repo, '.template-online-shop/packages')
    return existsSync(dir)
      ? walk(dir).filter((f) => /\.tsx?$/.test(f) && !f.includes('node_modules')).map((f) => readFileSync(f, 'utf8')).join('\n')
      : ''
  })()
  for (const [name, { key, removed }] of gone) {
    if (live.has(name) || name.length < 6) continue
    const word = new RegExp(`(?<![\\w$])${name}(?![\\w$])`)
    const hits = sources.filter((s) => word.test(s.text)).map((s) => s.file)
    if (!hits.length) continue
    if (word.test(templateText))
      warnings.push(`\`${name}\` left the documented API surface in ${removed} (${key}) but the shop template still uses it, so the site keeps showing it. Likely a surface.json gap, not a removal.`)
    else
      fail(`\`${name}\` (${key}) was removed in ${removed} but the site still mentions it (${hits.slice(0, 3).join(', ')}).\n  Remove or replace it on the site, or check it was not renamed.`)
  }
}

// ── (c) the template pins current versions ─────────────────────

const templateDir = resolve(repo, '.template-online-shop')
if (!existsSync(join(templateDir, 'package.json'))) {
  fail('.template-online-shop is not checked out. Run: git submodule update --init')
} else {
  const latest = { '@pikku/core': npmLatest('@pikku/core'), '@pikku/cli': latestCli }
  const pkgs = [join(templateDir, 'package.json'), ...(['packages', 'apps'].flatMap((d) => {
    const dir = join(templateDir, d)
    return existsSync(dir) ? readdirSync(dir).map((n) => join(dir, n, 'package.json')).filter(existsSync) : []
  }))]
  for (const pkg of pkgs) {
    const data = readJson(pkg)
    for (const field of ['dependencies', 'devDependencies', 'peerDependencies', 'overrides', 'resolutions']) {
      for (const name of ['@pikku/core', '@pikku/cli'] as const) {
        const range = data[field]?.[name]
        if (typeof range !== 'string' || !latest[name]) continue
        if (older(range, latest[name]!))
          fail(
            `${relative(repo, pkg)} pins ${name}@${range} (${field}) but ${latest[name]} is published.\n` +
              '  Fix: bump it in the template repo, push, then update the .template-online-shop submodule here and run bun run sync-snippets.'
          )
      }
    }
  }
}

// ── (e) config keys in snippets ────────────────────────────

const pikkuSource = resolvePikkuSource(root)
if (!pikkuSource) {
  warnings.push('config-key check skipped: no pikku-main checkout (set PIKKU_SOURCE_DIR or check it out at ../../../pikku-main).')
} else {
  const { entry } = await buildConfigEntry({ sourceDir: pikkuSource, version: reference.version })
  const keys = new Set<string>(entry.leaves.flatMap((leaf: any) => leaf.symbols.map((s: any) => s.name)))
  const configSnippets = readJson(resolve(root, 'scripts/config-snippets.json'))
  for (const [id, spec] of Object.entries<any>(configSnippets)) {
    if (spec.file !== 'pikku.config.json') continue
    for (const path of spec.keys as string[]) {
      const parts = path.split('.')
      for (let i = 1; i <= parts.length; i++) {
        const prefix = parts.slice(0, i).join('.')
        if (keys.has(prefix)) continue
        const parent = parts.slice(0, i - 1).join('.')
        const parentHasKids = i === 1 || [...keys].some((k) => k.startsWith(`${parent}.`))
        if (parentHasKids && (i === 1 || [...keys].some((k) => k.startsWith(`${parent}.`) && !k.slice(parent.length + 1).includes('.')))) {
          fail(`snippet "${id}" shows config key "${path}" but "${prefix}" is not in the config type (${pikkuSource}).\n  Fix the template's pikku.config.json, then run bun run sync-snippets.`)
        }
        break
      }
    }
  }
}

// ── report ─────────────────────────────────────────────────

for (const w of warnings) console.warn(`[check-cli] warning: ${w}`)
if (errors.length) {
  console.error(`\n[check-cli] ${errors.length} problem(s):\n`)
  for (const e of errors) console.error(` - ${e}\n`)
  console.error('Offline or knowingly stale? PIKKU_SKIP_CLI_CHECK=1 downgrades these to warnings.')
  process.exit(1)
}
console.log(`[check-cli] ok${SKIP ? ' (checks downgraded to warnings)' : ''}: reference ${reference.version}, ${mentioned.size} CLI mentions checked`)

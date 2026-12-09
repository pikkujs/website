#!/usr/bin/env node
/**
 * Vendors the API surface that ships inside `@pikku/cli` as `surface.json` —
 * the same data `pikku doc` prints — and writes the copy the SDK explorer at
 * /api fetches.
 *
 * Run via:  npm run sync-api-surface
 *
 * Which @pikku/cli is read, in order:
 *   --latest            install the newest published @pikku/cli into a scratch
 *                       directory and read that. This is the release routine:
 *                       the site's own pinned @pikku/cli is a dependency of the
 *                       site's functions, not of this page.
 *   PIKKU_CLI_DIR=...   the directory of an installed @pikku/cli
 *   otherwise           the one installed beside this repo
 *
 * The explorer also carries a Config section, and the same run writes the
 * /cli page's data (src/data/cli-reference.json). The CLI is read from the
 * same package (see scripts/lib/api-reference.mjs).
 * The config section needs the pikku monorepo checked out at the SAME version
 * (PIKKU_SOURCE_DIR, default ../../../pikku-main) because the config type is
 * not part of the published package.
 *
 * The surface is computed when the CLI is built, so it is always the truth
 * about the installed version rather than prose someone remembered to update.
 * We vendor a copy into src/data/surface.json so the site builds without the
 * monorepo checked out next to it.
 *
 * Nothing here is written by hand: to change what the explorer says, change
 * the JSDoc in the pikku source.
 */

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildCliEntry, buildConfigEntry, resolvePikkuSource } from './lib/api-reference.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

/**
 * In preference order. `surface.json` is a *build* artifact — it is listed in
 * @pikku/cli's `files`, so a published package carries one, but a fresh source
 * checkout does not until the CLI is built. That is why the .pikku-core
 * submodule sits below a sibling monorepo rather than above it: the submodule is
 * there to check prose against, and only has a surface if someone has built it.
 */
const latest = process.argv.includes('--latest')
let cliDirOverride = process.env.PIKKU_CLI_DIR ? resolve(process.env.PIKKU_CLI_DIR) : null
if (latest) {
  const scratch = resolve(tmpdir(), 'pikku-dev-latest-cli')
  mkdirSync(scratch, { recursive: true })
  writeFileSync(resolve(scratch, 'package.json'), '{"name":"scratch","private":true}\n')
  console.log(`[api-surface] installing @pikku/cli@latest into ${scratch}`)
  execFileSync(
    'npm',
    ['install', '@pikku/cli@latest', '--no-audit', '--no-fund', '--ignore-scripts', '--no-save'],
    { cwd: scratch, stdio: 'inherit' }
  )
  cliDirOverride = resolve(scratch, 'node_modules/@pikku/cli')
}
const SOURCES = [
  ...(cliDirOverride ? [resolve(cliDirOverride, 'surface.json')] : []),
  resolve(root, '../../node_modules/@pikku/cli/surface.json'),
  resolve(root, '../../../../pikku/main/packages/cli/surface.json'),
  resolve(root, '../../.pikku-core/packages/cli/surface.json'),
]
const VENDORED = resolve(root, 'src/data/surface.json')
/** The explorer at /api fetches this rather than importing it, so the page
    bundle stays empty and the 300-odd KB is a separate, cacheable request.
    It sits beside /api rather than under it: a static directory named `api`
    turns /api into a 301 to /api/, which the route then has to serve. */
const EXPLORER_DATA = resolve(root, 'public/api-surface.json')

/**
 * The steps the explorer knows how to place a door under, in the order the
 * surface itself defines: how you meet the doors while building. The labels
 * and prose live in src/components/Surface/surface-steps.ts — this is only
 * here so a step added upstream fails the sync rather than silently dropping
 * every door that arrives under it.
 */
const KNOWN_STEPS = [
  'create a function',
  'enhance it',
  'wire it up',
  'guard it',
  'orchestrate it',
  'test it',
]

// ── loading ────────────────────────────────────────────────

const loadSurface = () => {
  for (const source of SOURCES) {
    if (!existsSync(source)) continue
    const doc = JSON.parse(readFileSync(source, 'utf8'))
    return { doc, source }
  }
  if (cliDirOverride) {
    console.error(`[api-surface] ${cliDirOverride} has no surface.json.`)
    process.exit(1)
  }
  if (existsSync(VENDORED)) {
    return { doc: JSON.parse(readFileSync(VENDORED, 'utf8')), source: VENDORED }
  }
  console.error(
    `[api-surface] No surface.json found. Looked in:\n  ${SOURCES.join('\n  ')}\n` +
      'Install @pikku/cli, or check the pikku monorepo out next to this repo and build the CLI.'
  )
  process.exit(1)
}

// ── main ───────────────────────────────────────────────────

const { doc, source } = loadSurface()
mkdirSync(dirname(VENDORED), { recursive: true })
writeFileSync(VENDORED, `${JSON.stringify(doc, null, 2)}\n`)

const entryPoint = doc.entryPoints.find((candidate) => candidate.id === 'app')
if (!entryPoint) {
  console.error('[api-surface] surface.json has no "app" entry point.')
  process.exit(1)
}

const addonEntryPoint = doc.entryPoints.find((candidate) => candidate.id === 'addon')
if (!addonEntryPoint) {
  console.error(
    '[api-surface] surface.json has no "addon" entry point. The explorer offers it as ' +
      'one of two entry points, so a missing one means the site would silently stop ' +
      'covering addon authors.'
  )
  process.exit(1)
}

const known = new Set(KNOWN_STEPS)
const unknown = [
  ...new Set(doc.entryPoints.flatMap((entry) => entry.leaves.map((leaf) => leaf.step))),
].filter((step) => !known.has(step))
if (unknown.length > 0) {
  console.error(
    `[api-surface] surface.json introduced step(s) the site does not know: ${unknown.join(', ')}.\n` +
      'Add them to STEPS in src/components/Surface/surface-steps.ts, then to KNOWN_STEPS here.'
  )
  process.exit(1)
}

/* ── the explorer's copy ────────────────────────────────────
   Same data, cut down to what src/components/Surface renders: types and
   interfaces are reached through the values that take them, so listing them as exports
   in their own right is noise. Everything else the panel can show — docs,
   examples, members, signature — is kept.

   The prose for each step is NOT copied. It is fixed UI copy that lives in
   the component.
*/
const explorerDoc = {
  version: doc.version,
  entryPoints: doc.entryPoints.map((entry) => ({
    id: entry.id,
    job: entry.job,
    specifierBase: entry.specifierBase,
    summary: entry.summary,
    leaves: entry.leaves
      .map((leaf) => ({
        specifier: leaf.specifier,
        name: leaf.name,
        step: leaf.step,
        summary: leaf.summary,
        skill: leaf.skill ?? undefined,
        symbols: leaf.symbols.filter(
          (symbol) => symbol.kind !== 'type' && symbol.kind !== 'interface'
        ),
      }))
      .filter((leaf) => leaf.symbols.length > 0),
  })),
}

/* The CLI reference and the config section. The package directory is wherever
   surface.json was read from, which is the root of the @pikku/cli being
   described. The CLI has its own page, /cli, which imports this file at build
   time so every command is in the prerendered HTML; the /api explorer only
   points at it. */
const cliDir = dirname(source)
const cli = buildCliEntry({ cliDir, version: doc.version })
if (cli.unplaced.length > 0) {
  console.warn(
    `[api-surface] commands with no group in scripts/lib/api-reference.mjs (shown under "More"): ${cli.unplaced.join(', ')}`
  )
}
const CLI_REFERENCE = resolve(root, 'src/data/cli-reference.json')
writeFileSync(CLI_REFERENCE, `${JSON.stringify(cli.reference, null, 1)}\n`)

const pikkuSource = resolvePikkuSource(root)
let configStats = null
if (!pikkuSource) {
  console.error(
    '[api-surface] No pikku monorepo checkout found for the Config section. Check it out at the ' +
      `version of the CLI (${doc.version}) and set PIKKU_SOURCE_DIR, or leave it at ../../../pikku-main.`
  )
  process.exit(1)
}
{
  const config = await buildConfigEntry({ sourceDir: pikkuSource, version: doc.version })
  explorerDoc.entryPoints.push(config.entry)
  configStats = config.stats
}

mkdirSync(dirname(EXPLORER_DATA), { recursive: true })
writeFileSync(EXPLORER_DATA, JSON.stringify(explorerDoc))

const total = entryPoint.leaves.reduce((count, leaf) => count + leaf.symbols.length, 0)
const addonTotal = addonEntryPoint.leaves.reduce((count, leaf) => count + leaf.symbols.length, 0)
console.log(
  `[api-surface] pikku ${doc.version} — app: ${entryPoint.leaves.length} doors / ${total} exports, ` +
    `addon: ${addonEntryPoint.leaves.length} doors / ${addonTotal} exports`
)
console.log(
  `[api-surface] cli: ${cli.stats.commands} commands / ${cli.stats.flags} flags ` +
    `(${cli.stats.undescribedCommands} commands and ${cli.stats.undescribedFlags} flags without a description)`
)
console.log(
  `[api-surface] config: ${configStats.keys} keys (${configStats.undescribed} without a description); ` +
    `left out because the loader refuses them: ${configStats.excluded.join(', ') || 'none'}`
)
console.log(`[api-surface] read  ${source}`)
console.log(`[api-surface] wrote ${VENDORED}`)
console.log(`[api-surface] wrote ${EXPLORER_DATA}`)
console.log(`[api-surface] wrote ${CLI_REFERENCE}`)

/*
   public/api-surface.md — the same surface as plain text for an AI agent, one
   section per door, rendered by `pikku doc --ai` so it is never hand-written.
   The setup prompt (public/prompt.md) points agents here.
*/
const sibling = resolve(cliDir, '../../.bin/pikku')
const cliBin = existsSync(sibling) ? sibling : resolve(root, '../../node_modules/.bin/pikku')
const doors = entryPoint.leaves.map((leaf) => leaf.name)
const sections = doors.map((door) =>
  // Run from a directory with no pikku.config.json: `doc` loads the nearest
  // one, and a project config the CLI refuses would fail the sync.
  execFileSync(cliBin, ['doc', '--ai', door], { encoding: 'utf8', cwd: tmpdir() })
    .replace(/^\s*◇◆ pikku ::\s*/, '')
    .trimEnd()
)
const surfaceMd = [
  `# Pikku API surface (pikku ${doc.version})`,
  '',
  'Every door you import from in an app, and what each exports. Generated from the installed CLI (`pikku doc`). Run `pikku doc <name>` for one export in full.',
  '',
  ...sections.flatMap((section) => [section, '']),
].join('\n')
writeFileSync(resolve(root, 'public/api-surface.md'), surfaceMd)
console.log(`[api-surface] wrote public/api-surface.md (${doors.length} doors)`)

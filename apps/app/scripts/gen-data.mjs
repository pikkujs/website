// Splits the vendored catalogue into small static JSON files under public/__data, which Vite copies into
// dist/client. Prerender reads them from disk; client-side navigation fetches them (there is no server at runtime).
//   addons.json, addons/<slug>.json   from src/data/addons.json
//   openapis-browse.json               the connector rows of the /addons search, from public/registry/openapis.json
//   openapis/<slug>.json               per-spec detail: src/data/openapi-specs/<slug>.json when `npm run sync-registry`
//                                      produced it, otherwise the catalogue row
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const out = path.join(root, 'public/__data')
fs.rmSync(out, { recursive: true, force: true })
for (const d of ['addons', 'openapis']) fs.mkdirSync(path.join(out, d), { recursive: true })
const write = (rel, v) => fs.writeFileSync(path.join(out, rel), JSON.stringify(v))
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'))

const addons = readJson(path.join(root, 'src/data/addons.json')).addons
for (const a of addons) write(`addons/${a.slug}.json`, a)

/** Same rule as specSlug in scripts/generate-registry.mjs. */
const specSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '')
const apis = readJson(path.join(root, 'public/registry/openapis.json')).apis

/* Addon <-> spec pairs are listed by hand in src/data/addon-specs.json: only specs of the very API the addon
   wraps. Nothing is matched by name. A pair whose addon or spec has left the registry is dropped with a warning. */
const pairs = readJson(path.join(root, 'src/data/addon-specs.json'))
const apiByName = new Map(apis.map((a) => [a.name, a]))
const addonOf = new Map()
for (const [slug, names] of Object.entries(pairs)) {
  const known = addons.some((a) => a.slug === slug)
  for (const name of names) {
    if (known && apiByName.has(name)) addonOf.set(name, slug)
    else console.warn(`gen-data: dropped pair ${slug} <-> ${name}`)
  }
}
/* An addon has no provider of its own: take its spec's, or the vendor its name starts with. */
const VENDORS = [['aws-', 'amazonaws.com'], ['google-', 'googleapis.com'], ['microsoft-', 'microsoft.com']]
write('addons.json', addons.map((a) => {
  const specs = (pairs[a.slug] ?? []).filter((n) => addonOf.get(n) === a.slug).map((n) => ({ name: n, slug: specSlug(n), title: apiByName.get(n).title || n }))
  const provider = specs.length ? apiByName.get(specs[0].name).provider : VENDORS.find(([p]) => a.slug.startsWith(p))?.[1]
  return { slug: a.slug, name: a.name, title: a.title, category: a.category, description: a.description ?? null, functionCount: a.functions?.length ?? 0, logo: a.logo, provider, specs: specs.length ? specs : undefined }
}))

const metaPath = path.join(root, 'src/data/openapi-spec-meta.json')
const meta = fs.existsSync(metaPath) ? readJson(metaPath) : {}
const detailDir = path.join(root, 'src/data/openapi-specs')
const rows = apis.map((a) => {
  const auth = meta[`${a.name}@${a.version}`]?.auth
  return auth ? { ...a, auth } : a
})
// the search page downloads this one, so it carries only what a result shows or filters on
write('openapis-browse.json', { apis: rows.map(({ name, title, provider, categories, logo, operations, auth, apiStatus, pricingModel, freeTier }) => ({ name, title, provider, categories, logo, operations, auth, apiStatus, pricingModel, freeTier: freeTier || undefined, addon: addonOf.get(name) })) })
let rich = 0
for (const a of rows) {
  const slug = specSlug(a.name)
  const f = path.join(detailDir, `${slug}.json`)
  const detail = fs.existsSync(f) ? (rich++, readJson(f)) : a
  write(`openapis/${slug}.json`, { ...detail, slug })
}
console.log(`gen-data: ${addons.length} addons, ${apis.length} openapis (${rich} with full detail), ${new Set(addonOf.values()).size} addons paired with ${addonOf.size} specs`)

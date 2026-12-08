import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fumadocsMdx } from 'fumadocs-mdx/vite'
import path from 'node:path'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import type { Plugin } from 'vite'
import linkCrawl from '../../packages/vite-link-check/src/index.js'
import feeds from './plugins/feeds.mjs'
import { isIgnored, isKnown } from './link-gate.config.mjs'

// Plain TanStack Start config (Node target), like the starter template: Studio's deploy injects the Cloudflare
// adapter on top (vite.config.cf.ts) and prerenders under it, so nothing here is provider-specific.
const alias: Record<string, string> = { '@': path.resolve(import.meta.dirname, 'src') }

const isDraft = (f: string) => /^draft:\s*true\s*$/m.test(/^---\n([\s\S]*?)\n---/.exec(fs.readFileSync(f, 'utf8'))?.[1] ?? '')
/** Every docs/blog page's payload URL, so the prerender writes /payload/**.json next to the HTML. */
const contentPages = () => {
  const out: { path: string }[] = [{ path: '/payload/docs-tree.json' }, { path: '/payload/blog-index.json' }]
  const walk = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name)) : /\.mdx?$/.test(e.name) ? [path.join(dir, e.name)] : [])
  const docsDir = path.resolve(import.meta.dirname, 'content/docs'), blogDir = path.resolve(import.meta.dirname, 'content/blog')
  if (fs.existsSync(docsDir)) for (const f of walk(docsDir)) {
    const slugs = path.relative(docsDir, f).replace(/\.mdx?$/, '').split(path.sep).filter((s, i, a) => !(i === a.length - 1 && s === 'index'))
    out.push({ path: `/payload/docs/${slugs.length ? slugs.join('/') : 'index'}.json` })
  }
  if (fs.existsSync(blogDir)) for (const f of walk(blogDir)) {
    const m = /^(\d{4})-(\d{2})-(\d{2})-(.+?)\.mdx?$/.exec(path.basename(f))
    if (m && !isDraft(f)) out.push({ path: `/payload/blog/${m[1]}/${m[2]}/${m[3]}/${m[4]}.json` })
  }
  return out
}

/** Every addon and OpenAPI detail page, so the prerender writes them (the connectors are client-filled, the crawler cannot find them). */
const catalogPages = () => {
  const out: { path: string }[] = []
  const readJson = (f: string) => JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, f), 'utf8'))
  for (const a of readJson('src/data/addons.json').addons) out.push({ path: `/addons/${a.slug}` })
  // same rule as specSlug in scripts/generate-registry.mjs
  for (const a of readJson('public/registry/openapis.json').apis) out.push({ path: `/openapis/${String(a.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '')}` })
  return out
}

/** Writes public/__data before anything reads it. A plugin, not a package script, because Studio's CI runs vite build directly. */
const genData = (): Plugin => {
  let done = false
  return {
    name: 'gen-data',
    apply: 'build',
    buildStart() {
      if (done) return
      done = true
      execFileSync(process.execPath, ['scripts/gen-data.mjs'], { cwd: import.meta.dirname, stdio: 'inherit' })
    },
  }
}

/** The dev server does not serve public/<dir>/index.html for <dir>, as the static host does: do it for the /openapis redirect. */
const devRedirects = (): Plugin => ({
  name: 'dev-redirects',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      req.url = req.url?.replace(/^\/openapis\/?(?=\?|$)/, '/openapis/index.html')
      next()
    })
  },
})

/** These are only imported inside client effects; keep their chunks (mermaid alone is ~6 MB) out of the SSR bundle. */
const CLIENT_ONLY = ['mermaid', 'react-apexcharts', 'apexcharts', 'asciinema-player', '@stackblitz/sdk']
const clientOnly = (): Plugin => ({
  name: 'client-only-libs',
  enforce: 'pre',
  applyToEnvironment: (env) => env.config.consumer === 'server',
  resolveId(id) { if (CLIENT_ONLY.includes(id) || id === 'asciinema-player/dist/bundle/asciinema-player.css') return '\0client-only-empty' },
  load(id) { if (id === '\0client-only-empty') return 'export default {}' },
})

// Must be an object, not a function: Studio's injected vite.config.cf.ts mergeConfig()s over it.
const isBuild = process.argv.includes('build')

export default defineConfig({
  server: { host: '0.0.0.0', allowedHosts: true },
  resolve: { alias },
  // Addon and OpenAPI detail pages read the Studio registry on the server in production builds.
  define: isBuild ? { 'import.meta.env.VITE_CATALOGUE_SOURCE': JSON.stringify('registry') } : {},
  plugins: [
    genData(),
    devRedirects(),
    clientOnly(),
    fumadocsMdx(await import('./source.config') as any),
    tailwindcss(),
    tanstackStart({
      pages: [{ path: '/search-index.json' }, ...contentPages(), ...(isBuild ? [] : catalogPages())],
      // the search page links the spec of a ready addon; spec pages stay on demand in a build, like the rest of them
      prerender: { enabled: true, crawlLinks: true, autoSubfolderIndex: true, concurrency: 8, failOnError: false, ...(isBuild ? { filter: (page: { path: string }) => !page.path.startsWith('/openapis/') } : {}) },
    }),
    viteReact(),
    // order matters: both must run AFTER the prerender post-build
    feeds({ site: 'https://pikku.dev', title: 'Pikku Blog' }),
    linkCrawl({ isIgnored, isKnown }),
  ],
})

import { defineConfig, mergeConfig } from 'vite'
import { cloudflare } from '@cloudflare/vite-plugin'
import base from './vite.config'

// The Cloudflare Worker build of pikku.dev: vite.config.ts with the Cloudflare adapter merged on top, the same
// shape Studio's deploy injects. It prerenders under the adapter, so dist/client holds the static pages and
// dist/server/wrangler.json describes the Worker that serves everything the prerender did not write.
// Used by `bun run deploy`; plain `vite build` stays provider-agnostic.
export default defineConfig(mergeConfig(base, { plugins: [cloudflare({ viteEnvironment: { name: 'ssr' } })] }))

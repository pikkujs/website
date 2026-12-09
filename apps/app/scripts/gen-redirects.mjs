// Regenerates the legacy redirects: every old URL that moved, as a static redirect page under public/. Run: node scripts/gen-redirects.mjs
import fs from 'node:fs'
import path from 'node:path'
const SLUGS = { 'create a function': 'create', 'enhance it': 'enhance', 'wire it up': 'wire', 'guard it': 'guard', 'orchestrate it': 'orchestrate', 'test it': 'test' }
const OLD = '/docs/api-reference'
const STYLE = `html{background:#f4ecdd;color:#3d3125}body{margin:0;min-height:100vh;display:grid;place-items:center;font:16px/1.5 'Work Sans',system-ui,sans-serif;background:radial-gradient(ellipse at 20% 0%,#fbf6ec,#f4ecdd 60%)}main{text-align:center;padding:24px}h1{font:600 clamp(1.6rem,4vw,2.2rem) Fraunces,Georgia,serif;color:#2b2219;margin:0 0 .4em}a{color:#b0380a}code{font:.9em 'Geist Mono',ui-monospace,monospace;background:#ebdfc8;border:1px solid #dccfb4;border-radius:5px;padding:.08em .35em}html[data-theme=dark]{background:#15110d;color:#d9ccb5}html[data-theme=dark] body{background:radial-gradient(ellipse at 20% 0%,#1d1812,#15110d 60%)}html[data-theme=dark] h1{color:#f1e8d6}html[data-theme=dark] a{color:#e0a06a}html[data-theme=dark] code{background:#0f0c09;border-color:#3a3226}`
const THEME = `try{document.documentElement.dataset.theme=localStorage.getItem('theme')==='dark'?'dark':'light'}catch(e){}`
// One static page per rule: GitHub Pages has no server redirects. Canonical + meta refresh + JS fallback (keeps ?query, appended to the target's own, and, for in-site targets without their own #fragment, the #hash).
const page = (to) => {
  const external = /^https?:\/\//.test(to)
  const abs = external ? to : 'https://pikku.dev' + to.split('#')[0]
  return `<!doctype html>\n<html lang="en" data-theme="light">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Redirecting to ${to}</title>\n<link rel="canonical" href="${abs}">\n<meta http-equiv="refresh" content="0; url=${to}">\n<meta name="robots" content="noindex">\n<meta name="theme-color" content="#f4ecdd">\n<style>${STYLE}</style>\n<script>${THEME};window.location.replace("${to}"${external ? '' : to.includes('?') ? ' + window.location.search.replace("?", "&")' : ' + window.location.search'});</script>\n</head>\n<body><main><h1>Moved</h1><p>This page is now at <a href="${to}"><code>${to}</code></a>. Redirecting…</p></main></body>\n</html>\n`
}
const surface = JSON.parse(fs.readFileSync('src/data/surface.json', 'utf8'))
const app = surface.entryPoints.find((e) => e.id === 'app')
const r = new Map([[OLD, '/api'], [`${OLD}/addons`, '/api#addon'], ['/fabric', 'https://pikkustudio.app'], ['/developers', '/'], ['/docs/deploy/fabric', '/docs/deploy/pikku-studio'], ['/wires/bot', '/wires/agent'], ['/wires/cli', '/clients/cli'], ['/core/addons', '/extend'], ['/openapis', '/addons?kind=connectors']])
// docs pages folded into the feature pages
for (const [from, to] of [
  ['/docs/wiring', '/features'],
  ['/docs/core-features', '/getting-started'],
  ['/docs/addon', '/extend'],
  ['/docs/frontend', '/clients/sdks'],
  ['/docs/middleware', '/core/security'],
  ['/docs/runtimes', '/deploy/existing-app'],
  ['/docs/runtimes/google-cloud-run-functions', '/deploy/existing-app'],
  ['/docs/custom-runtimes', '/deploy/existing-app'],
  ['/docs/custom-runtimes/custom-mcp-server', '/wires/mcp'],
  ['/docs/api/pikku-task-scheduler', '/wires/cron'],
  ['/docs/advanced', '/api'],
  ['/docs/philosophy', '/features'],
  ['/docs/philosophy/vision', '/features'],
  ['/docs/philosophy/typed-clients', '/clients/sdks'],
  ['/docs/philosophy/types-and-schemas', '/core/function'],
  ['/docs/philosophy/architecture', '/core/function'],
  ['/docs/comparison', '/features'],
  ['/docs/comparison/hono', '/features'],
  ['/docs/comparison/nestjs', '/features'],
  ['/docs/comparison/encore', '/features'],
  ['/docs/navigation', '/docs'],
  ['/docs/wiring/channels/channel-route', '/wires/websocket'],
  ['/docs/wiring/channels/websocket-client', '/clients/sdks'],
  ['/docs/wiring/http/route-groups', '/wires/http'],
  ['/docs/wiring/mcp/tools', '/wires/mcp'],
  ['/docs/addon/secrets', '/extend/connectors'],
  ['/docs/core-features/variables', '/core/secrets'],
  ['/docs/core-features/testing', '/core/testing'],
  ['/docs/core-features/analytics', '/core/analytics'],
  ['/docs/core-features/functions', '/core/function'],
  ['/docs/wiring/cli', '/clients/cli'],
  ['/docs/wiring/cli/local-cli', '/clients/cli'],
  ['/docs/wiring/credentials', '/core/secrets'],
  ['/docs/wiring/http/cors', '/wires/http'],
  ['/docs/wiring/http/fetch-client', '/clients/sdks'],
  ['/docs/wiring/http', '/wires/http'],
  ['/docs/wiring/http/router', '/wires/http'],
  ['/docs/wiring/mcp/prompts', '/wires/mcp'],
  ['/docs/wiring/mcp/resources', '/wires/mcp'],
  ['/docs/wiring/queue/client', '/wires/queue'],
  ['/docs/wiring/queue/examples', '/wires/queue'],
  ['/docs/wiring/rpcs', '/wires/rpc'],
  ['/docs/wiring/rpcs/internal', '/wires/rpc'],
  ['/docs/wiring/channels', '/wires/websocket'],
  ['/docs/wiring/cli/remote-cli', '/clients/cli'],
  ['/docs/wiring/gateway', '/wires/gateway'],
  ['/docs/wiring/http/openapi', '/wires/http'],
  ['/docs/wiring/http/server-sent-events', '/wires/http'],
  ['/docs/wiring/mcp', '/wires/mcp'],
  ['/docs/runtimes/mcp-server', '/wires/mcp'],
  ['/docs/wiring/queue', '/wires/queue'],
  ['/docs/runtimes/bullmq', '/wires/queue'],
  ['/docs/runtimes/pg-boss', '/wires/queue'],
  ['/docs/runtimes/nats', '/wires/queue'],
  ['/docs/wiring/rpcs/deployment', '/wires/rpc'],
  ['/docs/wiring/rpcs/external', '/wires/rpc'],
  ['/docs/wiring/rpcs/react-query', '/clients/sdks'],
  ['/docs/wiring/scheduled-tasks', '/wires/cron'],
  ['/docs/wiring/triggers', '/wires/trigger'],
  ['/docs/wiring/workflows', '/wires/workflow'],
  ['/docs/wiring/workflows/steps', '/wires/workflow'],
  ['/docs/wiring/workflows/configuration', '/wires/workflow'],
  ['/docs/wiring/workflows/getting-started', '/wires/workflow'],
  ['/docs/wiring/workflows/import-n8n', '/core/coding-agents'],
  ['/docs/runtimes/aws-lambda', '/deploy/serverless'],
  ['/docs/runtimes/cloudflare-functions', '/deploy/cloudflare'],
  ['/docs/runtimes/bun-server', '/deploy/existing-app'],
  ['/docs/runtimes/tanstack-start', '/deploy/existing-app'],
  ['/docs/runtimes/express-middleware', '/deploy/existing-app'],
  ['/docs/runtimes/fastify-plugin', '/deploy/existing-app'],
  ['/docs/runtimes/uws-handler', '/deploy/existing-app'],
  ['/docs/runtimes/nextjs-app', '/deploy/existing-app'],
  ['/docs/runtimes/node-http-server', '/deploy/standalone'],
  ['/docs/frontend/react', '/clients/sdks'],
  ['/docs/middleware/auth-apikey', '/core/security'],
  ['/docs/middleware/auth-cookie', '/core/security'],
  ['/docs/runtimes/azure-functions', '/deploy/azure'],
  ['/docs/runtimes/ws-handler', '/deploy/standalone'],
  ['/docs/api/content-service', '/core/files'],
  ['/docs/api/credential-service', '/core/secrets'],
  ['/docs/api/deployment-service', '/wires/rpc'],
  ['/docs/api/event-hub', '/wires/websocket'],
  ['/docs/api/exception', '/docs/core-features/errors'],
  ['/docs/api/gateway-service', '/wires/gateway'],
  ['/docs/api/jwt-service', '/core/security'],
  ['/docs/api/logger', '/core/built-in-services'],
  ['/docs/api/meta-service', '/core/built-in-services'],
  ['/docs/api/queue-service', '/wires/queue'],
  ['/docs/api/scheduler-service', '/wires/cron'],
  ['/docs/api/secret-service', '/core/secrets'],
  ['/docs/api/session-store', '/core/security'],
  ['/docs/api/trigger-service', '/wires/trigger'],
  ['/docs/api/user-session-service', '/core/security'],
  ['/docs/api/variables-service', '/core/secrets'],
  ['/docs/api/workflow-service', '/wires/workflow'],
]) r.set(from, to)
for (const s of new Set(Object.values(SLUGS))) r.set(`${OLD}/${s}`, '/api')
for (const leaf of app.leaves) { const s = SLUGS[leaf.step]; if (s) r.set(`${OLD}/${s}/${leaf.name}`, `/api#app/${leaf.name}`) }
for (const [from, to] of r) { const d = path.join('public', from); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'index.html'), page(to)) }
console.log(`wrote ${r.size} redirect pages`)

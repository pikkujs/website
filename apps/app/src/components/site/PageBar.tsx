import { Link as RLink, useRouterState } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import './page-bar.css'

/* Back and next on every feature page, stuck to the bottom of the screen. This list is the one
   place the reading order lives; it follows the feature groups and their order in nav-data.ts. */

const ORDER: [path: string, label: string][] = [
  // Write it once
  ['/core/function', 'Functions'],
  ['/core/services', 'Services'],
  ['/core/middleware', 'Middleware'],
  ['/core/errors', 'Errors'],
  ['/core/versioning', 'Versioning'],
  ['/core/coding-agents', 'Coding agents'],
  // Platform
  ['/core/webhooks', 'Webhooks'],
  ['/core/email', 'Email'],
  ['/core/files', 'Files'],
  ['/core/built-in-services', 'Built-in services'],
  ['/core/treeshaking', 'Tree-shaking'],
  // Addons
  ['/extend', 'Addons'],
  ['/extend/connectors', 'Connectors'],
  ['/extend/reuse', 'Your own addons'],
  ['/extend/security', 'Addon security'],
  ['/extend/remote', 'Remote addons'],
  // Database
  ['/core/database', 'Database'],
  // Build on top of it
  ['/clients/sdks', 'Typed SDKs'],
  ['/clients/apps', 'Apps'],
  ['/clients/cli', 'CLI'],
  ['/clients/translations', 'Translations'],
  // Call it from anywhere
  ['/wires/http', 'HTTP'],
  ['/wires/websocket', 'WebSockets'],
  ['/wires/rpc', 'RPC'],
  ['/wires/mcp', 'MCP'],
  ['/wires/gateway', 'Chat gateways'],
  ['/wires/queue', 'Queues'],
  ['/wires/cron', 'Scheduled tasks'],
  ['/wires/trigger', 'Triggers'],
  ['/wires/agent', 'AI agents'],
  ['/wires/workflow', 'Workflows'],
  // Keep it safe
  ['/core/better-auth', 'Better Auth'],
  ['/core/security', 'Permissions'],
  ['/core/scopes', 'Scopes and roles'],
  ['/core/audit', 'Audit'],
  ['/core/secrets', 'Secrets and variables'],
  ['/core/safety-net', 'Safety net'],
  // Test it
  ['/core/testing', 'Testing'],
  ['/core/virtual-users', 'Virtual users'],
  ['/core/scorers', 'Scorers and judges'],
  // Ship it and watch it
  ['/deploy/existing-app', 'Add to an existing app'],
  ['/deploy/standalone', 'Standalone'],
  ['/deploy/cloudflare', 'Cloudflare'],
  ['/deploy/serverless', 'AWS Lambda'],
  ['/deploy/azure', 'Azure Functions'],
  ['/core/feature-flags', 'Feature flags'],
  ['/core/analytics', 'Analytics and telemetry'],
]

const indexOf = (pathname: string) => ORDER.findIndex(([path]) => path === pathname.replace(/\/$/, ''))

export function PageBar() {
  const at = useRouterState({ select: (s) => indexOf(s.location.pathname) })
  if (at < 0) return null
  const back = ORDER[at - 1] ?? ['/', 'Overview']
  const next = ORDER[at + 1] ?? ['/features', 'All features']
  return (
    <nav className="pbar" aria-label="Previous and next page">
      <div className="pbar-in">
        <RLink to={back[0] as any} className="pbar-link pbar-back" activeProps={{}}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span><span className="pbar-hint">Back</span> {back[1]}</span>
        </RLink>
        <p className="pbar-here">
          <strong>{ORDER[at][1]}</strong> <span>{at + 1} of {ORDER.length}</span>
        </p>
        <RLink to={next[0] as any} className="pbar-link pbar-next" activeProps={{}}>
          <span><span className="pbar-hint">Next</span> {next[1]}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </RLink>
      </div>
    </nav>
  )
}

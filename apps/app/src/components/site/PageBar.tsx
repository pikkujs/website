import { Link as RLink, useRouterState } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import './page-bar.css'

/* Back and next on every feature page, stuck to the bottom of the screen. This list is the one
   place the reading order lives. */

const ORDER: [path: string, label: string][] = [
  ['/core/function', 'Functions'],
  ['/core/database', 'Database'],
  ['/core/better-auth', 'Better Auth'],
  ['/core/security', 'Permissions'],
  ['/core/scopes', 'Scopes and roles'],
  ['/core/secrets', 'Secrets and variables'],
  ['/core/addons', 'Addons'],
  ['/wires/http', 'HTTP'],
  ['/wires/websocket', 'WebSockets'],
  ['/core/email', 'Email'],
  ['/wires/queue', 'Queues'],
  ['/wires/cron', 'Scheduled tasks'],
  ['/wires/trigger', 'Triggers'],
  ['/wires/gateway', 'Chat gateways'],
  ['/wires/mcp', 'MCP'],
  ['/wires/agent', 'AI agents'],
  ['/wires/workflow', 'Workflows'],
  ['/wires/rpc', 'RPC'],
  ['/clients/apps', 'Apps'],
  ['/clients/cli', 'CLI'],
  ['/core/services', 'Services'],
  ['/core/built-in-services', 'Built-in services'],
  ['/core/safety-net', 'Safety net'],
  ['/core/testing', 'Testing'],
  ['/core/virtual-users', 'Virtual users'],
  ['/core/versioning', 'Versioning'],
  ['/core/treeshaking', 'Tree-shaking'],
  ['/deploy/standalone', 'Standalone'],
  ['/deploy/cloudflare', 'Cloudflare'],
  ['/deploy/serverless', 'AWS Lambda'],
  ['/deploy/azure', 'Azure Functions'],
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

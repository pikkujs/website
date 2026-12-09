import type { SurfaceEntryPointId, SurfaceLeaf } from './surface.types';

/* Where "Read the guide" goes. A door with a page of its own is named here;
   any other door falls back to the page for the skill the data names. The
   explorer renders in the browser only, so the link gate never sees these:
   every path has to be a page that exists. */

const BY_DOOR: Record<string, string> = {
  function: '/core/function',
  setup: '/core/services',
  addon: '/extend',
  analytics: '/core/analytics',
  error: '/docs/core-features/errors',
  middleware: '/docs/core-features/middleware',
  secrets: '/core/secrets',
  variables: '/core/secrets',
  channel: '/wires/websocket',
  cli: '/clients/cli',
  gateway: '/wires/gateway',
  http: '/wires/http',
  mcp: '/wires/mcp',
  queue: '/wires/queue',
  scheduler: '/wires/cron',
  trigger: '/wires/trigger',
  auth: '/core/security',
  scopes: '/core/scopes',
  agent: '/docs/wiring/ai-agents',
  workflow: '/wires/workflow',
  scenarios: '/core/testing',
};

const BY_SKILL: Record<string, string> = {
  'pikku-addon': '/extend',
  'pikku-agent': '/docs/wiring/ai-agents',
  'pikku-auth': '/core/security',
  'pikku-concepts': '/core/function',
  'pikku-middleware': '/docs/core-features/middleware',
  'pikku-scenario': '/core/testing',
  'pikku-services': '/core/services',
  'pikku-wiring': '/features',
  'pikku-workflow': '/wires/workflow',
};

export const guideFor = (entry: SurfaceEntryPointId, leaf: SurfaceLeaf): string | null => {
  // Setting up an addon is a different job from setting up an app.
  if (entry === 'addon' && leaf.name === 'setup') return '/docs/addon/creating';
  return BY_DOOR[leaf.name] ?? (leaf.skill ? BY_SKILL[leaf.skill] : undefined) ?? null;
};

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Pk } from '@pikku/theme-brand';
import Link from '@/components/site/Link';
import Layout from '@/components/site/Layout';
import { Close, Hero, SectionHead } from '@/components/Story/Hero';
import { Flow, HowItWorks } from '@/components/Story/Figure';
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory';
import { Limits, type Limit } from '@/components/Story/Limits';
import { Beats } from '@/components/Story/Beats';
import * as Art from './home/art';
import { LOGOS } from './home/logos';
import { ANATOMY, ONE_CALL } from './home/story';
import './home/home.css';

const GITHUB = 'https://github.com/pikkujs/pikku';

/* ── the ending: the way into every feature page ─────────────────────────── */

type Feature = { title: string; text: string; to: string; art: React.FC; wide?: boolean };
type Group = {
  id: string; title: string; text: string; pig: string; layout: 'lead' | 'two' | 'stack';
  features: Feature[]; also?: { name: string; to: string }[];
};

/* Each group gets one pigment, so the colour says which group a tile belongs to. */
const GROUPS: Group[] = [
  {
    id: 'write', title: 'Write it once', pig: 'var(--color-clay)', layout: 'lead',
    text: 'The function is the unit. Everything else is handed to it or built on it.',
    features: [
      { title: 'Functions', text: 'Write the logic once, with its input, output and checks, and call it from everything.', to: '/core/function', art: Art.FunctionArt, wide: true },
      { title: 'Services', text: 'Database, files, email and your own clients, passed in.', to: '/core/services', art: Art.ServicesArt },
      { title: 'Addons', text: 'Add ready-made integrations, or generate one from OpenAPI.', to: '/core/addons', art: Art.AddonsArt },
      { title: 'Versioning', text: 'Change a contract without breaking callers.', to: '/core/versioning', art: Art.VersionArt },
    ],
    also: [
      { name: 'Secrets and variables', to: '/core/secrets' },
      { name: 'Typed errors', to: '/docs/core-features/errors' },
      { name: 'Tree-shaking', to: '/core/treeshaking' },
      { name: 'OpenAPI addons', to: '/openapis' },
      { name: 'Remote addons', to: '/docs/addon/consuming' },
    ],
  },
  {
    id: 'call', title: 'Call it from anywhere', pig: 'var(--color-slate)', layout: 'two',
    text: 'The same function answers each of these, with the same checks.',
    features: [
      { title: 'HTTP, queues, cron and triggers', text: 'Requests, background jobs, schedules and outside events.', to: '/wires/http', art: Art.WiresArt },
      { title: 'AI agents and MCP', text: 'Your functions as tools for your own agents and for MCP clients.', to: '/wires/agent', art: Art.AiArt },
      { title: 'Workflows', text: 'Steps that are written down, so a crash doesn’t start them over.', to: '/wires/workflow', art: Art.WorkflowArt },
      { title: 'WebSockets', text: 'Real-time channels in both directions.', to: '/wires/websocket', art: Art.SocketArt },
    ],
    also: [
      { name: 'MCP', to: '/wires/mcp' },
      { name: 'RPC', to: '/wires/rpc' },
      { name: 'CLI', to: '/wires/cli' },
      { name: 'Chat gateways', to: '/wires/gateway' },
      { name: 'Server-sent events', to: '/docs/wiring/http/server-sent-events' },
      { name: 'OpenAPI spec', to: '/docs/wiring/http/openapi' },
    ],
  },
  {
    id: 'apps', title: 'Build the apps on top', pig: 'var(--color-rose)', layout: 'stack',
    text: 'Web, desktop and mobile apps, calling the backend with its own types.',
    features: [
      { title: 'Web, desktop and mobile', text: 'A Vite and React app with a generated client, wrapped for desktop and phones with Tauri.', to: '/core/apps', art: Art.AppsArt },
    ],
    also: [
      { name: 'React hooks', to: '/docs/frontend/react' },
      { name: 'React Query hooks', to: '/docs/wiring/rpcs/react-query' },
      { name: 'Translations', to: '/docs/frontend/i18n' },
      { name: 'Native apps', to: '/docs/deploy/native-apps' },
    ],
  },
  {
    id: 'safe', title: 'Keep it safe', pig: 'var(--color-moss)', layout: 'stack',
    text: 'Who is calling, what they may do, and proof that it still works.',
    features: [
      { title: 'Auth, permissions and middleware', text: 'Checks that run before your code, wherever the call came from.', to: '/core/security', art: Art.SecurityArt },
      { title: 'Virtual user testing', text: 'AI personas use your running app and report what broke.', to: '/docs/core-features/virtual-users', art: Art.VirtualUsersArt },
    ],
    also: [
      { name: 'Better Auth', to: '/docs/middleware/better-auth' },
      { name: 'Credentials and OAuth2', to: '/docs/wiring/credentials' },
      { name: 'Scenarios', to: '/docs/core-features/scenarios' },
      { name: 'Unit tests', to: '/docs/core-features/testing' },
    ],
  },
  {
    id: 'ship', title: 'Ship it and watch it', pig: 'var(--color-ochre)', layout: 'two',
    text: 'Run it where you like, then see what it is doing.',
    features: [
      { title: 'Deploy anywhere', text: 'One binary with your app inside, or the API on Cloudflare, AWS or Azure.', to: '/docs/deploy', art: Art.DeployArt },
      { title: 'Telemetry and analytics', text: 'OTLP traces and logs, and typed product events.', to: '/docs/core-features/analytics', art: Art.TelemetryArt },
    ],
    also: [
      { name: 'Standalone', to: '/deploy/standalone' },
      { name: 'Runtimes', to: '/docs/runtimes' },
      { name: 'Feature flags', to: '/docs/core-features/feature-flags' },
      { name: 'Audit trail', to: '/docs/api/audit-service' },
      { name: 'Logging', to: '/docs/api/logger' },
    ],
  },
];

function Tile({ f }: { f: Feature }) {
  return (
    <Link to={f.to} className={`sh-tile${f.wide ? ' sh-tile-wide' : ''}`}>
      <f.art />
      <div className="sh-tile-words">
        <h4 className="display">
          {f.title}
          <ArrowRight aria-hidden="true" />
        </h4>
        <p>{f.text}</p>
      </div>
    </Link>
  );
}

function FeatureGroup({ g }: { g: Group }) {
  const lead = g.layout === 'lead' ? g.features[0] : undefined;
  const rest = lead ? g.features.slice(1) : g.features;
  const cols = g.layout === 'lead' ? ' sh-tiles-3' : g.layout === 'two' ? ' sh-tiles-2' : '';
  return (
    <section className="sh-fgroup" aria-labelledby={`g-${g.id}`} style={{ '--pig': g.pig } as React.CSSProperties}>
      <header className="sh-group-head">
        <h3 id={`g-${g.id}`} className="display">{g.title}</h3>
        <p>{g.text}</p>
      </header>
      <ul className={`sh-tiles${cols}`}>
        {lead && <li className="sh-lead-row"><Tile f={lead} /></li>}
        {rest.map((f) => <li key={f.title}><Tile f={f} /></li>)}
      </ul>
      {g.also && (
        <p className="hm-also">
          <span>Also:</span>
          {g.also.map((a) => <Link key={a.to} to={a.to}>{a.name}</Link>)}
        </p>
      )}
    </section>
  );
}

/* ── the hero ───────────────────────────────────────────────────────────── */

const ORBIT = ['HTTP', 'MCP', 'queues', 'agents', 'cron', 'CLI', 'workflows', 'WebSocket'];

/** The chameleon in its circle, with the ways in written round the rim. */
function LogoArt() {
  const c = 280;
  return (
    <svg className="sh-art" viewBox="0 0 560 560" role="img" aria-labelledby="logoT">
      <title id="logoT">The Pikku chameleon in a circle, with HTTP, MCP, queues, agents, cron, CLI, workflows and WebSocket written around it.</title>
      <circle className="wash" cx={c} cy={c} r="178" />
      <circle className="ink" cx={c} cy={c} r="190" />
      <circle className="ink ink-thin ink-dash" cx={c} cy={c} r="214" />
      <Pk x={c - 140} y={c - 140} width={280} height={280} color="var(--color-clay)" />
      {ORBIT.map((word, i) => {
        const a = (i / ORBIT.length) * Math.PI * 2 - Math.PI / 2 + 0.2;
        // rounded so the server and the browser print the same numbers
        const at = (r: number, f: (n: number) => number) => Math.round(c + f(a) * r);
        const x = at(252, Math.cos), y = at(248, Math.sin);
        const dx = at(214, Math.cos), dy = at(214, Math.sin);
        return (
          <g key={word} className="orbit-word" style={{ '--i': i } as React.CSSProperties}>
            <circle cx={dx} cy={dy} r="5" fill="var(--color-clay)" />
            <text className="hand" x={x} y={y + 7} textAnchor="middle">{word}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── three layers: where the pieces come together ───────────────────────── */

const LAYERS = [
  {
    title: 'Apps',
    chips: ['Web', 'iOS and Android', 'Desktop', 'CLI', 'MCP'],
    text: 'A web app, the same web app wrapped for iOS and Android with Tauri, a desktop app that can carry the backend inside it, a CLI and an MCP server. They all call the same functions.',
  },
  {
    title: 'Your functions',
    chips: ['auth', 'validation', 'permissions'],
    text: 'Logic lives in one place. Sign-in, validation, scopes and permissions are declared on the function and run wherever it is called from, so you never write them twice.',
  },
  {
    title: 'Whatever is underneath',
    chips: ['Database', 'Queue', 'Scheduler', 'Email', 'Secrets', 'AI'],
    text: 'The database, queue, scheduler, email, secrets and AI are interfaces. Swap one for another, or leave the default. Your functions call the same interface either way, though each backend has its own limits.',
  },
];

function ThreeLayers() {
  return (
    <section id="three-layers" className="sh-band" aria-labelledby="h-layers">
      <div className="sh-wrap">
        <SectionHead
          id="h-layers"
          title="Apps on top. Backend underneath. Pikku in the middle."
          lede="None of them know about each other, only about your functions. So either side can change without rewriting the other, and the whole thing is ordinary TypeScript you can open, read and change."
          note="three layers"
        />
        <div className="hm-layers">
          <ol className="hm-stack" aria-label="The three layers">
            {LAYERS.map((l, i) => (
              <li key={l.title} className={`hm-layer${i === 1 ? ' is-mid' : ''}`}>
                {i === 1 && <Pk size={40} color="var(--color-clay)" />}
                <ul>{l.chips.map((c) => <li key={c}>{c}</li>)}</ul>
              </li>
            ))}
          </ol>
          <ol className="hm-points">
            {LAYERS.map((l, i) => (
              <li key={l.title}>
                <span className="hm-num display" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="display">{l.title}</h3>
                  <p>{l.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ── the ending ─────────────────────────────────────────────────────────── */

const BUILT_ON: { name: string; logo?: keyof typeof LOGOS | (keyof typeof LOGOS)[]; url: string; does: string }[] = [
  { name: 'TanStack', logo: 'tanstack', url: 'https://tanstack.com', does: 'routing and data loading in the app' },
  { name: 'React', logo: 'react', url: 'https://react.dev', does: 'the web app and its hooks' },
  { name: 'Better Auth', logo: 'betterauth', url: 'https://better-auth.com', does: 'sign-in and sessions' },
  { name: 'Vercel AI SDK', logo: 'vercel', url: 'https://ai-sdk.dev', does: 'the model calls behind agents' },
  { name: 'Tauri', logo: 'tauri', url: 'https://tauri.app', does: 'desktop and mobile shells' },
  { name: 'Kysely', logo: 'kysely', url: 'https://kysely.dev', does: 'typed SQL' },
  { name: 'Bun', logo: 'bun', url: 'https://bun.com', does: 'the runtime and the single binary' },
  { name: 'MCP', logo: 'mcp', url: 'https://modelcontextprotocol.io', does: 'functions as tools for AI clients' },
  { name: 'SQLite', logo: 'sqlite', url: 'https://sqlite.org', does: 'a database in a file' },
  { name: 'Postgres', logo: 'postgres', url: 'https://www.postgresql.org', does: 'a database on a server' },
  { name: 'Vite', url: 'https://vite.dev', does: 'the frontend build and dev server' },
  { name: 'Zod', url: 'https://zod.dev', does: 'schemas, or any Standard Schema library' },
];

function Logo({ id }: { id: keyof typeof LOGOS }) {
  const [box, d, extra] = LOGOS[id];
  return (
    <svg viewBox={box} aria-hidden="true" className="hm-logo">
      {extra && <path d={extra} />}
      <path d={d} />
    </svg>
  );
}

const LIMITS: Limit[] = [
  { text: 'Desktop and mobile builds are unsigned and do not update themselves. Windows builds are not tested in CI, and iOS only on the simulator.', to: '/docs/deploy/native-apps' },
  { text: 'The single binary is built with Bun, and serves one static or single-page app. There is no server-side rendering.', to: '/docs/deploy' },
  { text: 'Cloudflare, AWS and Azure deploys carry the API only. Host the app as static files, or point a native app at the API.', to: '/docs/deploy' },
  { text: 'Pikku runs your frontend’s own build; it never builds the app for you.' },
  { text: 'OTLP telemetry is exported from pikku serve and the single binary, not yet from serverless deploys.' },
];

export default function Home() {
  return (
    <Layout
      title="Pikku: the full-stack TypeScript platform"
      description="Pikku is the full-stack TypeScript platform for the agentic era: one typed function, checked the same way, called from your web, desktop and mobile apps, HTTP, queues, agents and workflows, shipped as one binary or to the cloud."
    >
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Pikku"
            tagline="The full-stack TypeScript platform for the agentic era."
            art={<LogoArt />}
            note="it all starts with one function"
          >
            <Link to="/getting-started" className="btn-ink">Get started</Link>
            <a href="#one-function" className="btn-line">Follow one function</a>
          </Hero>

          <ScrollStory mascot
            id="one-function"
            variant="list"
            title="It starts with one function."
            lede="Here is cancelOrder, from the online shop Pikku ships as a template. It declares what it needs and who may call it, then does its job. Scroll through what each line is for."
            note="the rest of this page follows it"
            items={ANATOMY}
          />

          <ScrollStory mascot
            id="one-call"
            alt
            title="Every call gets the same checks."
            lede="Someone presses Cancel. Before cancelOrder’s own code runs, the call is checked in this order, whichever way it came in."
            note="a 401 or a 403 never reaches your code"
            items={ONE_CALL}
          />

          <Beats
            beats={[{
              id: 'safety-net',
              title: 'Some mistakes never get as far as a call.',
              text: 'Wire cancelOrder to an open route and the build stops, because it needs a signed-in user. Name a scope nobody declared and it won’t type-check. A table change that would drop data waits for your yes.',
              art: Art.SafetyArt,
              to: '/core/safety-net',
              cta: 'What the compiler catches',
            }]}
          />

          <HowItWorks
            id="ways-in"
            title="Then everything can call it."
            lede="In the shop, the same cancelOrder is called by the web app, sits behind an HTTP route, is a tool for the operations agent and a node in drawn workflows. None of that changed the function."
            note="more on the Functions page"
          >
            <Flow mascot
              title="The ways into cancelOrder"
              stages={[
                { title: 'Called from', chips: ['web app', 'POST /orders/:orderId/cancel', 'ops agent', 'workflow node', 'other functions'] },
                { title: 'cancelOrder', main: true, via: 'same checks' },
                { title: 'Hands off', lines: ['queue: audit-event', 'picked up by a worker'], mono: false, via: 'then' },
              ]}
            />
            <p className="hm-more"><Link to="/core/function">See every way in on the Functions page <ArrowRight size={16} aria-hidden="true" /></Link></p>
          </HowItWorks>

          <Beats
            beats={[
              {
                id: 'realtime',
                title: 'When something changes, the page can hear it.',
                text: 'A function publishes to a topic, and a subscribe function decides which topic each caller may follow. Browsers listen over server-sent events or a WebSocket channel.',
                art: Art.SocketArt,
                to: '/wires/websocket',
                cta: 'Realtime and WebSockets',
              },
              {
                id: 'email',
                title: 'And people can hear it by email.',
                text: 'Templates are plain HTML with strings per locale and a theme, compiled into a typed renderer. While you develop, nothing is sent: each email is logged.',
                art: Art.EmailArt,
                to: '/core/email',
                cta: 'Email',
              },
            ]}
          />

          <HowItWorks
            id="apps"
            title="Your apps call it with its own types."
            lede="pikku all writes a typed client from your exposed functions. The web app’s cancel button calls cancelOrder through it, so rename orderId and the app stops compiling until it is fixed. The same app is wrapped for desktop and phones with Tauri."
            note="no API layer to keep in step"
          >
            <Flow mascot
              title="From function to app"
              stages={[
                { title: 'expose: true', lines: ['cancelOrder'], mono: true },
                { title: 'pikku all', lines: ['.pikku/sdk/…/exposed'], mono: true, via: 'generates' },
                { title: 'Web app', lines: ['usePikkuMutation(', "  'cancelOrder')"], mono: true, via: 'imports' },
                { title: 'Desktop and mobile', chips: ['macOS', 'Windows', 'Linux', 'Android', 'iOS'], via: 'Tauri' },
              ]}
            />
            <p className="hm-more"><Link to="/core/apps">How the apps fit together <ArrowRight size={16} aria-hidden="true" /></Link></p>
          </HowItWorks>

          <Beats
            beats={[{
              id: 'versioning',
              title: 'One day its contract has to change.',
              text: 'Keep the old version running beside the new one. getItem@v1 still answers while the plain name moves to the newest, and pikku versions check fails CI if a published contract changes.',
              art: Art.VersionArt,
              to: '/core/versioning',
              cta: 'Versioning',
            }]}
          />

          <ThreeLayers />

          <HowItWorks
            id="ship"
            title="Then ship it all together."
            lede="One command compiles the API, your built web app and SQLite support into a single Bun binary, with your migrations in a folder beside it. Copy the output to a machine and run it. Or put the API on Cloudflare, AWS or Azure and host the app as static files."
            note="one file, or the cloud"
          >
            <Flow mascot
              title="Shipping it"
              stages={[
                { title: 'Your project', chips: ['functions', 'built web app', 'migrations'] },
                { title: 'pikku deploy apply', lines: ['--provider standalone'], mono: true, via: 'run' },
                { title: 'One binary', main: true, via: 'gives you' },
                { title: 'Or the cloud', chips: ['Cloudflare', 'AWS', 'Azure'], lines: ['API only'], via: 'or' },
              ]}
            />
            <p className="hm-more"><Link to="/deploy/standalone">The single binary <ArrowRight size={16} aria-hidden="true" /></Link></p>
          </HowItWorks>

          <Beats
            beats={[{
              id: 'targeted-deploys',
              title: 'And each target gets only what it needs.',
              text: 'Pikku reads which services each function uses, and tells your service factory, so a unit holding only cancelOrder can skip building the payment client. Functions are grouped into workers or Lambdas by the services they share, by tag or route, or one each.',
              art: Art.TreeArt,
              to: '/core/treeshaking',
              cta: 'Tree-shaking and targeted deploys',
            }]}
          />

          <section id="built-on" className="sh-band" aria-labelledby="h-built">
            <div className="sh-wrap">
              <SectionHead
                id="h-built"
                title="It stands on good open source."
                lede="Pikku doesn’t reinvent these. It builds on them, and you can use each of them directly too."
                note="thank you, all of you"
              />
              <ul className="hm-built">
                {BUILT_ON.map((b) => (
                  <li key={b.name}>
                    <a href={b.url} target="_blank" rel="noopener noreferrer">
                      <span className="hm-mark" aria-hidden="true">
                        {b.logo ? <Logo id={b.logo as keyof typeof LOGOS} /> : <span className="hm-initial display">{b.name[0]}</span>}
                      </span>
                      <span className="hm-built-words">
                        <strong>{b.name}</strong>
                        <span>{b.does}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="hm-also hm-also-plain">
                <span>And more:</span> Express, Fastify, Next.js, Redis, MongoDB, NATS, BullMQ, pg-boss and Playwright.
              </p>

              <Limits items={LIMITS} more={{ to: '/docs/philosophy/limitations', label: 'Every known limit' }} />
            </div>
          </section>

          <section id="explore" className="sh-band sh-alt" aria-labelledby="h-lot">
            <div className="sh-wrap">
              <SectionHead
                id="h-lot"
                title="That was one function. Here is the rest."
                lede="Every feature has its own page, told the same way."
                note="pick a thread"
              />
              <div className="sh-groups">
                <FeatureGroup g={GROUPS[0]} />
                <FeatureGroup g={GROUPS[1]} />
                <div className="sh-pair">
                  <FeatureGroup g={GROUPS[2]} />
                  <FeatureGroup g={GROUPS[3]} />
                </div>
                <FeatureGroup g={GROUPS[4]} />
                <Link to="/features" className="sh-tile sh-tile-more">
                  <h4 className="display">
                    And the rest
                    <ArrowRight aria-hidden="true" />
                  </h4>
                  <p>Secrets, variables, feature flags, typed errors, tree-shaking and more, on one page.</p>
                </Link>
              </div>
            </div>
          </section>

          <Close mascot title="Write one function. Call it from everything.">
            <Link to="/getting-started" className="btn-ink">Get started</Link>
            <a href={GITHUB} className="btn-line">View on GitHub</a>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  );
}

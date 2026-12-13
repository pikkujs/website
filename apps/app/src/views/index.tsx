import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Pk } from '@pikku/theme-brand';
import Link from '@/components/site/Link';
import Layout from '@/components/site/Layout';
import { featureGroup, type GroupId } from '@/components/site/nav-data';
import { Close, Hero, SectionHead } from '@/components/Story/Hero';
import { Sheet, type DeckItem } from '@/components/Story/Deck';
import { CodeFlipProvider } from '@/components/Story/ScrollStory';
import '@/components/Story/deck.css';
import * as Art from './home/art';
import { LOGOS } from './home/logos';
import './home/home.css';

const GITHUB = 'https://github.com/pikkujs/pikku';

/* ── the ending: the way into every feature page ─────────────────────────── */

type Feature = { title: string; text: string; to: string; art: React.FC; wide?: boolean };
type Group = {
  id: string; title: string; text: string; pig: string; layout: 'lead' | 'two' | 'three' | 'stack';
  features: Feature[]; also?: { name: string; to: string }[];
};

/* Each group gets one pigment, so the colour says which group a tile belongs to. Names, sentences and colours are
   shared with the menu and /features. */
const heading = (key: GroupId) => {
  const { id, title, text, pig } = featureGroup(key);
  return { id, title, text, pig };
};

const GROUPS: Group[] = [
  {
    ...heading('write'), layout: 'lead',
    features: [
      { title: 'Functions', text: 'Write the logic once, with its input, output and checks, and call it from everything.', to: '/core/function', art: Art.FunctionArt, wide: true },
      { title: 'Services', text: 'Database, files, email and your own clients, passed in.', to: '/core/services', art: Art.ServicesArt },
      { title: 'Versioning', text: 'Change a contract without breaking callers.', to: '/core/versioning', art: Art.VersionArt },
    ],
    also: [
      { name: 'Secrets and variables', to: '/core/secrets' },
      { name: 'Middleware', to: '/core/middleware' },
      { name: 'Typed errors', to: '/core/errors' },
      { name: 'Coding agents', to: '/core/coding-agents' },
    ],
  },
  {
    ...heading('platform'), layout: 'two',
    features: [
      { title: 'Webhooks', text: 'Stripe’s signed events taken in through a queue, and your own sent out signed and retried.', to: '/core/webhooks', art: Art.WebhooksArt },
      { title: 'Email', text: 'A React component per email, filled in and sent from any function.', to: '/core/email', art: Art.EmailArt },
    ],
    also: [
      { name: 'Files', to: '/core/files' },
      { name: 'Built-in services', to: '/core/built-in-services' },
      { name: 'Tree-shaking', to: '/core/treeshaking' },
    ],
  },
  {
    ...heading('addons'), layout: 'two',
    features: [
      { title: 'Connectors', text: 'Stripe and two hundred more as typed functions, or one generated from an OpenAPI spec.', to: '/extend/connectors', art: Art.AddonsArt },
      { title: 'Remote addons', text: 'Call an addon on its own server, with a token you name and a deadline.', to: '/extend/remote', art: Art.RemoteArt },
    ],
    also: [
      { name: 'What an addon is', to: '/extend' },
      { name: 'Your own addons', to: '/extend/reuse' },
      { name: 'Addon security', to: '/extend/security' },
      { name: 'Search all addons', to: '/addons' },
      { name: 'Widgets (coming soon)', to: '/extend#widgets' },
    ],
  },
  {
    ...heading('data'), layout: 'two',
    features: [
      { title: 'Tables, migrations and types', text: 'Describe a table, and pikku db writes the migration and types your queries.', to: '/core/database', art: Art.TablesArt },
      { title: 'Personal data and secrets', text: 'Mark a column, and a security build reports it when it reaches a log.', to: '/core/database#settings-security', art: Art.PrivateArt },
    ],
    also: [
      { name: 'Database commands (pikku db)', to: '/core/database#commands' },
      { name: 'SQLite and Postgres', to: '/core/database#settings-sqlite' },
      { name: 'Storage backends', to: '/core/built-in-services' },
    ],
  },
  {
    ...heading('call'), layout: 'two',
    features: [
      { title: 'HTTP, queues, cron and triggers', text: 'Requests, background jobs, schedules and outside events.', to: '/wires/http', art: Art.WiresArt },
      { title: 'AI agents and MCP', text: 'Your functions as tools for your own agents and for MCP clients.', to: '/wires/agent', art: Art.AiArt },
      { title: 'Workflows', text: 'Steps that are written down, so a crash doesn’t start them over.', to: '/wires/workflow', art: Art.WorkflowArt },
      { title: 'WebSockets', text: 'Real-time channels in both directions.', to: '/wires/websocket', art: Art.SocketArt },
    ],
    also: [
      { name: 'MCP', to: '/wires/mcp' },
      { name: 'RPC', to: '/wires/rpc' },
      { name: 'Chat gateways', to: '/wires/gateway' },
      { name: 'Server-sent events', to: '/wires/http' },
      { name: 'OpenAPI spec', to: '/wires/http' },
    ],
  },
  {
    ...heading('apps'), layout: 'three',
    features: [
      { title: 'Typed SDKs', text: 'Clients for HTTP, RPC, React and WebSockets, written from your functions, so a wrong call fails to compile.', to: '/clients/sdks', art: Art.SdkArt },
      { title: 'Web, desktop and mobile', text: 'A Vite and React app with a generated client, wrapped for desktop and phones with Tauri.', to: '/clients/apps', art: Art.AppsArt },
      { title: 'CLI', text: 'A command-line program made from your functions, run on your machine or on your server as a signed-in user.', to: '/clients/cli', art: Art.CliArt },
    ],
    also: [
      { name: 'React hooks', to: '/clients/sdks' },
      { name: 'React Query hooks', to: '/clients/sdks' },
      { name: 'Translations', to: '/clients/translations' },
      { name: 'Native apps', to: '/clients/apps' },
    ],
  },
  {
    ...heading('safe'), layout: 'two',
    features: [
      { title: 'Auth, permissions and middleware', text: 'Checks that run before your code, wherever the call came from.', to: '/core/security', art: Art.SecurityArt },
      { title: 'Safety net', text: 'The build refuses open routes, undeclared scopes and changed contracts.', to: '/core/safety-net', art: Art.NetArt },
    ],
    also: [
      { name: 'Better Auth', to: '/core/better-auth' },
      { name: 'Scopes and roles', to: '/core/scopes' },
      { name: 'Audit', to: '/core/audit' },
      { name: 'Secrets', to: '/core/secrets' },
      { name: 'Credentials and OAuth2', to: '/core/secrets' },
    ],
  },
  {
    ...heading('test'), layout: 'three',
    features: [
      { title: 'Tests', text: 'Write what a person does once, and run it over the API or in a browser.', to: '/core/testing', art: Art.TestsArt },
      { title: 'Virtual users', text: 'Made-up people use your running app and report what broke.', to: '/core/virtual-users', art: Art.VirtualUsersArt },
      { title: 'Scorers & Judges', text: 'Grade your agents’ answers with code or a model.', to: '/core/scorers', art: Art.ScoresArt },
    ],
    also: [
      { name: 'Scenarios', to: '/core/testing' },
    ],
  },
  {
    ...heading('ship'), layout: 'two',
    features: [
      { title: 'Deploy anywhere', text: 'One binary with your app inside, or the API on Cloudflare, AWS or Azure.', to: '/core/treeshaking', art: Art.DeployArt },
      { title: 'Telemetry and analytics', text: 'OTLP traces and logs, and typed product events.', to: '/core/analytics', art: Art.TelemetryArt },
    ],
    also: [
      { name: 'Add to an existing app', to: '/deploy/existing-app' },
      { name: 'Standalone', to: '/deploy/standalone' },
      { name: 'Runtimes', to: '/deploy/existing-app' },
      { name: 'Feature flags', to: '/core/feature-flags' },
      { name: 'Logging', to: '/core/built-in-services' },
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
  const cols = g.layout === 'three' || (lead && rest.length === 3) ? ' sh-tiles-3' : g.layout === 'two' || lead ? ' sh-tiles-2' : '';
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

/** One project, drawn as a sheet: the app on top, the server underneath, and the chameleon on the seam between them. */
function ProjectArt() {
  return (
    <svg className="sh-art hm-project" viewBox="0 0 560 540" role="img" aria-labelledby="projectT">
      <title id="projectT">
        A sheet labelled your-project. Its top half is the frontend: a browser window, a laptop and a phone. Its bottom half is the backend: a database, a clock, a letter and a robot. The Pikku chameleon sits on the line between the halves, with arrows both ways marked typed calls.
      </title>
      <ellipse className="wash" cx="282" cy="276" rx="262" ry="232" />
      {/* the sheet */}
      <path className="ink ink-fill" d="M44 52 L516 46 L520 500 L40 506 Z" />
      <text className="hand" x="60" y="40">your-project/</text>

      {/* frontend half */}
      <text className="hand hand-pig hm-half" x="66" y="92">frontend</text>
      <g>
        <path className="ink ink-fill" d="M70 112 L268 109 L270 232 L72 234 Z" />
        <path className="ink ink-thin" d="M71 132 L269 130" />
        <circle className="ink ink-thin" cx="84" cy="121" r="3.5" /><circle className="ink ink-thin" cx="97" cy="121" r="3.5" />
        <path className="ink ink-thin" d="M90 156 L200 155 M90 176 L240 175 M90 196 L176 195" />
        <path className="ink ink-clay" d="M196 206 L250 205 L251 222 L197 223 Z" />
      </g>
      <g>
        <path className="ink ink-fill" d="M300 126 L432 124 L434 204 L302 206 Z" />
        <path className="ink" d="M286 214 L450 212 L440 226 L296 228 Z" />
        <path className="ink ink-thin" d="M320 150 L400 149 M320 170 L380 169" />
      </g>
      <g>
        <path className="ink ink-fill" d="M458 110 L500 109 L502 214 L460 216 Z" />
        <path className="ink ink-thin" d="M474 202 L486 202 M466 124 L494 123" />
      </g>

      {/* the seam, and Pikku on it */}
      <path className="ink ink-dash" d="M44 276 L230 274 M334 274 L518 272" />
      <path className="ink ink-clay" d="M200 252 L200 298 M192 262 L200 250 L208 262 M192 288 L200 300 L208 288" />
      <path className="ink ink-clay" d="M364 252 L364 298 M356 262 L364 250 L372 262 M356 288 L364 300 L372 288" />
      <Pk x={240} y={232} width={86} height={86} color="var(--color-clay)" />
      <text className="hand hand-pig" x="430" y="266" textAnchor="middle">typed calls</text>

      {/* backend half */}
      <text className="hand hand-pig hm-half" x="66" y="330">backend</text>
      <g>
        <ellipse className="ink ink-fill" cx="112" cy="366" rx="38" ry="12" />
        <path className="ink ink-fill" d="M74 366 L74 438 C 84 452, 140 452, 150 438 L150 366" />
        <path className="ink ink-thin" d="M74 390 C 90 402, 134 402, 150 390 M74 414 C 90 426, 134 426, 150 414" />
        <text className="hand" x="112" y="478" textAnchor="middle">database</text>
      </g>
      <g>
        <circle className="ink ink-fill" cx="228" cy="402" r="40" />
        <path className="ink" d="M228 376 L228 404 L246 414" />
        <text className="hand" x="228" y="478" textAnchor="middle">jobs</text>
      </g>
      <g>
        <path className="ink ink-fill" d="M298 370 L392 368 L394 432 L300 434 Z" />
        <path className="ink ink-clay" d="M299 371 L346 404 L393 369" />
        <text className="hand" x="346" y="478" textAnchor="middle">email</text>
      </g>
      <g>
        <path className="ink ink-fill" d="M424 380 L488 378 L490 436 L426 438 Z" />
        <path className="ink" d="M456 378 L456 358 M450 356 L462 356" />
        <circle className="ink ink-thin" cx="444" cy="402" r="6" /><circle className="ink ink-thin" cx="470" cy="402" r="6" />
        <path className="ink ink-thin" d="M442 422 L472 421" />
        <text className="hand" x="458" y="478" textAnchor="middle">agents</text>
      </g>
    </svg>
  )
}

/* ── the two halves ─────────────────────────────────────────────────────── */

type Gets = { title: string; text: string; to: string }

/** What the backend half gives you. Checked against @pikku/core 0.12.166, @pikku/cli 0.12.221 and the shop template. */
const BACKEND: Gets[] = [
  { title: 'An API', text: 'Each function can answer an HTTP route, and the OpenAPI spec is written for you.', to: '/wires/http' },
  { title: 'A database', text: 'SQLite or Postgres, typed queries, and migrations that pikku db generate writes from your changes.', to: '/core/database' },
  { title: 'Sign-in and permissions', text: 'Sessions through Better Auth, and who-may-do-what declared on each function, checked on every call.', to: '/core/security' },
  { title: 'Background work', text: 'Queues, schedules, and workflows whose finished steps are not repeated after a crash.', to: '/wires/queue' },
  { title: 'Email and files', text: 'Email templates with a version per language, and uploads sent straight to storage.', to: '/core/files' },
  { title: 'AI agents', text: 'Agents that use your functions as tools, and an MCP server for AI clients.', to: '/wires/agent' },
]

/** What the frontend half gives you, from @pikku/react, the generated SDK and the starter template. */
const FRONTEND: Gets[] = [
  { title: 'A React app to start from', text: 'pikku app new adds a Vite and React app to the project, from the starter template.', to: '/clients/apps' },
  { title: 'Clients it writes for you', text: 'Typed SDKs for routes, functions, hooks and WebSocket channels. Rename a field on the server and the app stops compiling until it is fixed.', to: '/clients/sdks' },
  { title: 'Hooks for every call', text: 'usePikkuQuery and usePikkuMutation load and change data by function name, through React Query.', to: '/clients/sdks' },
  { title: 'Sign-in from the app', text: 'The Better Auth client, already pointed at your API.', to: '/core/better-auth' },
  { title: 'Translations', text: 'Every string the user sees comes from a message file, and TypeScript catches a missing one.', to: '/clients/translations' },
  { title: 'A chat for your agents', text: 'A ready-made chat component that talks to the agents on your backend.', to: '/clients/apps' },
]

function GetList({ items, label }: { items: Gets[]; label: string }) {
  return (
    <div className="hm-gets">
      <p className="note hm-gets-note" aria-hidden="true">{label}</p>
      <ul className="hm-get-list">
        {items.map((g) => (
          <li key={g.title}>
            <svg className="hm-tick" viewBox="0 0 28 28" aria-hidden="true">
              <path className="ink ink-clay" d="M5 15 L11 21 L23 6" />
            </svg>
            <div>
              <Link to={g.to} className="hm-get-title">{g.title}</Link>
              <p>{g.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

const sheet = (snippet: DeckItem['snippet'], focus?: DeckItem['focus']): DeckItem => ({ name: String(snippet), title: String(snippet), text: '', snippet, focus })

function Backend() {
  return (
    <section id="backend" className="sh-band hm-half-band" aria-labelledby="h-backend" style={{ '--pig': 'var(--color-slate)' } as React.CSSProperties}>
      <div className="sh-wrap">
        <SectionHead
          id="h-backend"
          title="The backend: write functions, get a server."
          lede="Your server logic is plain TypeScript functions. Pikku runs them as your API and hands them what a real product needs, so the database, sign-in and background jobs are there from the first day."
          note="the bottom half of the sheet"
        />
        <div className="hm-split">
          <GetList items={BACKEND} label="what you get" />
          <figure className="hm-write">
            <figcaption className="note">what you write</figcaption>
            <div className="hm-code" style={{ '--cols': 60 } as React.CSSProperties}>
              <Sheet item={sheet('cancelOrder', ['description:', 'input:', 'scopes:', 'owner:', 'func: async'])} active tight />
            </div>
            <p className="hm-write-text">A function from the online shop template: what it does, what it takes, who may call it, then the work itself.</p>
          </figure>
        </div>
      </div>
    </section>
  )
}

type Place = { title: string; text: string; to: string }

/** Where the finished project can go (the Apps and deploy pages). */
const SHIP: Place[] = [
  { title: 'The web', text: 'served by your API, from the same address', to: '/clients/apps' },
  { title: 'Desktop', text: 'macOS, Windows and Linux, with Tauri', to: '/clients/apps' },
  { title: 'Phones', text: 'Android and iOS, from the same app', to: '/clients/apps' },
  { title: 'One binary', text: 'the API and the app in a single file', to: '/deploy/standalone' },
  { title: 'The cloud', text: 'the API on Cloudflare, AWS or Azure', to: '/core/treeshaking' },
]

function Frontend() {
  return (
    <section id="frontend" className="sh-band sh-alt hm-half-band" aria-labelledby="h-frontend" style={{ '--pig': 'var(--color-rose)' } as React.CSSProperties}>
      <div className="sh-wrap">
        <SectionHead
          id="h-frontend"
          title="The frontend: a React app that already knows your backend."
          lede="Your app lives in the same project. Pikku writes the code that connects it to the server, so every call is typed end to end, and one command runs both while you work."
          note="the top half"
        />
        <div className="hm-split is-flipped">
          <figure className="hm-write">
            <figcaption className="note">what you write</figcaption>
            <div className="hm-code" style={{ '--cols': 60 } as React.CSSProperties}>
              <Sheet item={sheet('ft-rpc-react')} active />
            </div>
            <p className="hm-write-text">The shop’s order page, loading an order and cancelling it. Both calls are checked against the server’s functions.</p>
            <Sheet item={sheet('cmd-dev')} active />
            <p className="hm-write-text">Runs the API and every app together, with hot reload.</p>
          </figure>
          <GetList items={FRONTEND} label="what you get" />
        </div>

        <div className="hm-ship">
          <h3 className="display hm-ship-h">Then ship both, together.</h3>
          <ul className="hm-ship-list">
            {SHIP.map((p) => (
              <li key={p.title}>
                <Link to={p.to} className="hm-place">
                  <strong className="display">{p.title}</strong>
                  <span>{p.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

const BUILT_ON: { name: string; logo: keyof typeof LOGOS; url: string; does: string }[] = [
  { name: 'TypeScript', logo: 'typescript', url: 'https://www.typescriptlang.org', does: 'one language, front to back' },
  { name: 'React', logo: 'react', url: 'https://react.dev', does: 'the web app and its hooks' },
  { name: 'TanStack', logo: 'tanstack', url: 'https://tanstack.com', does: 'routing and data loading in the app' },
  { name: 'Vite', logo: 'vite', url: 'https://vite.dev', does: 'the frontend build and dev server' },
  { name: 'Tauri', logo: 'tauri', url: 'https://tauri.app', does: 'desktop and mobile shells' },
  { name: 'Kysely', logo: 'kysely', url: 'https://kysely.dev', does: 'typed SQL' },
  { name: 'Better Auth', logo: 'betterauth', url: 'https://better-auth.com', does: 'sign-in and sessions' },
  { name: 'Zod', logo: 'zod', url: 'https://zod.dev', does: 'schemas, or any Standard Schema library' },
  { name: 'Bun', logo: 'bun', url: 'https://bun.com', does: 'the runtime and the single binary' },
  { name: 'SQLite', logo: 'sqlite', url: 'https://sqlite.org', does: 'a database in a file' },
  { name: 'Postgres', logo: 'postgres', url: 'https://www.postgresql.org', does: 'a database on a server' },
  { name: 'Vercel AI SDK', logo: 'vercel', url: 'https://ai-sdk.dev', does: 'the model calls behind agents' },
];

function BuiltOn() {
  return (
    <section id="built-on" className="sh-band" aria-labelledby="h-built">
      <div className="sh-wrap">
        <SectionHead
          id="h-built"
          title="Built on the technology we love."
          lede="Pikku doesn’t reinvent these. It builds on them, and you can use each of them directly too."
          note="thank you, all of you"
        />
        <ul className="hm-built">
          {BUILT_ON.map((b) => {
            const [box, d, extra] = LOGOS[b.logo];
            return (
              <li key={b.name}>
                <a href={b.url} target="_blank" rel="noopener noreferrer">
                  <span className="hm-mark" aria-hidden="true">
                    <svg viewBox={box} className="hm-logo">
                      {extra && <path d={extra} />}
                      <path d={d} />
                    </svg>
                  </span>
                  <span className="hm-built-words">
                    <strong>{b.name}</strong>
                    <span>{b.does}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Pikku: full-stack TypeScript, backend and frontend in one project"
      description="Pikku is a full-stack TypeScript environment: server functions and a React app in one project, joined by a generated typed client, with a database, sign-in, jobs, email and AI agents included, shipped to the web, desktop, phones, one binary or the cloud."
    >
      <CodeFlipProvider>
        <div className="sh hm">
          <Hero
            title={<>Backend and frontend, <em className="hm-em">in one TypeScript project.</em></>}
            tagline="Pikku is a full-stack TypeScript environment. Write your server functions and your React app side by side, call one from the other with full types, and ship them together."
            art={<ProjectArt />}
            note="hi, I’m Pikku"
          >
            <Link to="/getting-started" className="btn-ink">Get started</Link>
            <a href="#backend" className="btn-line">See what you get</a>
          </Hero>

          <Backend />
          <Frontend />

          <section id="explore" className="sh-band sh-alt" aria-labelledby="h-lot">
            <div className="sh-wrap">
              <SectionHead
                id="h-lot"
                title="That was the outline. Here is the detail."
                lede="Every feature has its own page, told the same way."
                note="pick a thread"
              />
              <div className="sh-groups">
                {GROUPS.map((g) => <FeatureGroup key={g.id} g={g} />)}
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

          <BuiltOn />

          <Close
            mascot
            title="Go on, try it"
            lead={{ headline: 'One command to start.', text: 'Run it in a new folder and you have a working app on your own machine. Open source, no account, nothing to sign up for.' }}
            command="npx pikku dev"
            agentPrompt="Use https://pikku.dev/prompt.md to set up Pikku"
          >
            <Link to="/getting-started" className="btn-ink">Get started</Link>
            <a href={GITHUB} className="btn-line">View on GitHub</a>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  );
}

import React from 'react';
import Link from '@/components/site/Link';
import Layout from '@/components/site/Layout';
import CodeBlock from '@/components/site/CodeBlock';
import {
  PaperPage, Section, Wrap, Eyebrow, H1, H2, Lead,
  BtnPrimary, BtnGhost, CodeCard, Terminal, CheckItem, StepBadge,
} from '@/components/PaperLayout';
import { WiringIcon } from '@/components/WiringIcons';
import { GoodToKnow, type Gotcha } from '@/components/Story/GoodToKnow';
import { SnippetTerm } from '@/components/Story/Deck';
import snippets from '@/data/snippets.json';
import styles from './getting-started.module.css';

/* ── Step heading ────────────────────────────────────────── */
function StepHead({ n, title }: { n: number; title: string }) {
  return (
    <div className={styles.stepHead}>
      <StepBadge n={n} />
      <H2 style={{ margin: 0 }}>{title}</H2>
    </div>
  );
}

/* ── Simple terminal card for one-off commands ───────────── */
function Cmd({ lines }: { lines: React.ReactNode[] }) {
  return (
    <div className={styles.cmd}>
      {lines.map((l, i) => <div key={i}>{l}</div>)}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Hero
   ───────────────────────────────────────────────────────── */
function Hero() {
  return (
    <header className={styles.hero}>
      <Wrap>
        <Eyebrow>Getting started</Eyebrow>
        <H1>From an empty folder to a <em>running platform.</em></H1>
        <Lead>
          Two commands stand between you and a complete backend — database, auth, content,
          email and workflows, running locally and ready to deploy.
        </Lead>
      </Wrap>
    </header>
  );
}

/* ─────────────────────────────────────────────────────────
   Step 1 — Create
   ───────────────────────────────────────────────────────── */
function StepCreate() {
  return (
    <Section>
      <Wrap>
        <StepHead n={1} title="Create your project" />
        <p className={styles.stepBody}>
          The generator scaffolds a working project — pick a template, and you get example
          functions, wirings, and a local database schema to start from.
        </p>
        <Cmd lines={[
          <><span className={styles.prompt}>$</span> bun create pikku@latest</>,
          <span className={styles.dim}>✔ template downloaded · dependencies installed</span>,
          <span className={styles.dim}>→ cd my-app</span>,
        ]} />
        <p className={styles.stepBody}>
          Commands on this site are written as <code>pikku …</code>. On an Apple Silicon Mac,
          install it once with Homebrew:
        </p>
        <Cmd lines={[<><span className={styles.prompt}>$</span> brew install pikkujs/pikku/pikku</>]} />
        <p className={styles.stepBody}>
          Anywhere else, use the copy in your project and put <code>bunx</code> in front, as
          in <code>bunx pikku dev</code>. A project that doesn’t have it yet adds it first:
        </p>
        <Cmd lines={[<><span className={styles.prompt}>$</span> bun add -d @pikku/cli</>]} />
      </Wrap>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────
   Step 2 — Run the platform
   ───────────────────────────────────────────────────────── */
function StepRun() {
  return (
    <Section variant="alt">
      <Wrap>
        <StepHead n={2} title="Start the whole platform" />
        <p className={styles.stepBody}>
          One command boots everything. Not just an HTTP server — the database is introspected
          and typed, auth and content are live, and email previews work.
        </p>
        <div className={styles.runGrid}>
          <Terminal />
          <div className={styles.runChecks}>
            <CheckItem>Database up, schema introspected, end-to-end types generated</CheckItem>
            <CheckItem>Auth, content, secrets and email previews — already working</CheckItem>
            <CheckItem>Exactly what runs in production — no separate local setup to maintain</CheckItem>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────
   Step 3 — Write & wire a function
   ───────────────────────────────────────────────────────── */
const WIRE_CHIPS = [
  { icon: 'http', label: 'HTTP', link: '/wires/http' },
  { icon: 'websocket', label: 'WebSocket', link: '/wires/websocket' },
  { icon: 'rpc', label: 'RPC', link: '/wires/rpc' },
  { icon: 'queue', label: 'Queue', link: '/wires/queue' },
  { icon: 'cron', label: 'Cron', link: '/wires/cron' },
  { icon: 'workflow', label: 'Workflow', link: '/wires/workflow' },
  { icon: 'bot', label: 'AI Agent', link: '/docs/wiring/ai-agents' },
  { icon: 'mcp', label: 'MCP', link: '/wires/mcp' },
  { icon: 'cli', label: 'CLI', link: '/clients/cli' },
];

function StepWrite() {
  return (
    <Section>
      <Wrap>
        <StepHead n={3} title="Write a function, wire it up" />
        <p className={styles.stepBody}>
          A Pikku function receives your services and typed input — no decorators, no classes.
          Wiring connects it to the outside world. Add more wires whenever you like; the
          function never changes.
        </p>
        <div className={styles.codeGrid}>
          <CodeCard filename="src/items.functions.ts">
            <CodeBlock language="typescript">{snippets.listCategories}</CodeBlock>
          </CodeCard>
          <CodeCard filename="src/items.http.ts" badge="add more anytime">
            <CodeBlock language="typescript">{snippets.httpSingleRoute}</CodeBlock>
          </CodeCard>
        </div>
        <div className={styles.chips}>
          {WIRE_CHIPS.map((c) => (
            <Link key={c.label} to={c.link} className={styles.chip}>
              <WiringIcon wiringId={c.icon} size={15} />
              {c.label}
            </Link>
          ))}
        </div>
      </Wrap>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────
   Step 4 — Ship it
   ───────────────────────────────────────────────────────── */
function StepShip() {
  return (
    <Section variant="alt">
      <Wrap>
        <StepHead n={4} title="Ship it" />
        <p className={styles.stepBody}>
          The same application deploys three ways — a standalone binary you run anywhere,
          your own cloud, or fully managed on Pikku Studio.
        </p>
        <div className={styles.shipGrid}>
          <div className={styles.shipCard}>
            <h3>Standalone</h3>
            <p>One self-contained server you run on infrastructure you control.</p>
            <Link to="/deploy/standalone" className={styles.shipLink}>Standalone</Link>
          </div>
          <div className={styles.shipCard}>
            <h3>Your cloud</h3>
            <p>Deploy to Cloudflare or AWS. Your account, your bill, no lock-in.</p>
            <span className={styles.shipLinks}>
              <Link to="/deploy/cloudflare" className={styles.shipLink}>Cloudflare</Link>
              <Link to="/deploy/serverless" className={styles.shipLink}>AWS Lambda</Link>
            </span>
          </div>
          <div className={styles.shipCard}>
            <h3>Pikku Studio</h3>
            <p>Managed hosting with observability and an assistant that knows your system.</p>
            <a href="https://pikkustudio.app" className={styles.shipLink}>Pikku Studio</a>
          </div>
        </div>
        <p className={`${styles.stepBody} ${styles.shipLead}`}>
          Plan first to see exactly what will be created, then apply. The shop template does both for the
          standalone server:
        </p>
        <div className={`sh ${styles.shipTerm}`}>
          <SnippetTerm snippets={['cmd-deploy-plan', 'cmd-binary']} />
        </div>
        <p className={styles.shipNote}>
          Every provider and flag is in the <Link to="/cli#pikku-deploy">CLI reference</Link>.
        </p>
      </Wrap>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────
   Good to know: the generator and what Pikku does not do
   ───────────────────────────────────────────────────────── */
/* Checked against create-pikku 0.12.19 (its options, template list and the starter's Bun requirement) and the
   engines field of @pikku/core and @pikku/cli 0.12. */
const GOTCHAS: Gotcha[] = [
  { text: <>With no options, <code>bun create pikku@latest</code> makes <code>./my-app</code> from the starter template, keeps its default frontend, installs the dependencies and runs Pikku setup. <code>--name</code> picks another folder. The starter uses Bun and refuses any other package manager, so install Bun first or pass <code>--skip-install</code> to only create the files.</> },
  { text: <>The other options are <code>--template</code>, <code>--install</code>, <code>--package-manager</code>, <code>--version</code> for a template version or branch, <code>--frontend</code> for which frontend app to keep, <code>--yarn-link</code> for a local Pikku checkout and <code>--variations</code>, which opens the full menu. Passing them all up front skips the prompts.</> },
  { text: <>The other templates are servers (express, express-middleware, fastify, fastify-plugin, bun, uws, ws and cli), serverless (aws-lambda, aws-lambda-websocket, cloudflare-workers and cloudflare-websocket), queues and workflows (bullmq, pg-boss, workflows-pg-boss, workflows-bullmq, mesh-rpc-pg and mesh-rpc-redis), full-stack and AI (nextjs, nextjs-full, tanstack, ai-postgres and gateway-whatsapp) and mcp-server.</> },
  { text: 'Pikku needs Node 24 or later, or Bun. Your functions run on a server or a serverless runtime, and browsers get the generated typed clients.' },
  { text: 'Functions take and return JSON. They do not accept multipart file uploads: clients ask the content service for signed upload and download URLs, so the file bytes never pass through your functions.', to: '/core/files' },
  { text: 'Pikku is 0.x. A minor release, such as 0.12 to 0.13, can contain breaking changes, which the changelog lists under Breaking.' },
];

function Known() {
  return <div className="sh"><GoodToKnow items={GOTCHAS} /></div>;
}

/* ─────────────────────────────────────────────────────────
   What's next
   ───────────────────────────────────────────────────────── */
const NEXT = [
  { icon: 'http', title: 'Core Features', desc: 'Functions, services, middleware, permissions', link: '/core/function' },
  { icon: 'websocket', title: 'Channels', desc: 'Real-time with WebSocket', link: '/wires/websocket' },
  { icon: 'queue', title: 'Queues', desc: 'Background job processing', link: '/wires/queue' },
  { icon: 'bot', title: 'AI Agents', desc: 'Conversational AI with tools', link: '/docs/wiring/ai-agents' },
  { icon: 'workflow', title: 'Workflows', desc: 'Durable multi-step processes', link: '/wires/workflow' },
  { icon: 'mcp', title: 'MCP', desc: 'Expose functions to AI models', link: '/wires/mcp' },
];

function NextSteps() {
  return (
    <Section>
      <Wrap>
        <Eyebrow>What's next</Eyebrow>
        <H2>You have a running platform. <em>Here's where to go.</em></H2>
        <div className={styles.nextGrid}>
          {NEXT.map((n) => (
            <Link key={n.title} to={n.link} className={styles.nextCard}>
              <span className={styles.nextIcon}><WiringIcon wiringId={n.icon} size={20} /></span>
              <span>
                <span className={styles.nextTitle}>{n.title}</span>
                <span className={styles.nextDesc}>{n.desc}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className={styles.nextActions}>
          <BtnPrimary to="/docs">Full documentation</BtnPrimary>
          <BtnGhost to="/developers">Pikku for developers</BtnGhost>
        </div>
      </Wrap>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────
   Page
   ───────────────────────────────────────────────────────── */
export default function GettingStartedPage() {
  return (
    <Layout
      title="Getting Started"
      description="From an empty folder to a running platform — create a project, run pikku dev, and get a complete backend with database, auth, email and workflows."
    >
      <PaperPage>
        <Hero />
        <StepCreate />
        <StepRun />
        <StepWrite />
        <StepShip />
        <Known />
        <NextSteps />
      </PaperPage>
    </Layout>
  );
}

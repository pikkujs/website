import React from 'react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { Limits } from '@/components/Story/Limits'
import { LIMITS, PROPERTIES, RUN } from './workflow-page/content'
import './workflow-page/workflow.css'

/** A run log with ticks, a lightning strike, and an arrow back to the top: replay. */
function LedgerArt() {
  const rows = [
    { y: 92, word: 'basket', done: true },
    { y: 150, word: 'order', done: true },
    { y: 208, word: 'payment', done: true },
    { y: 266, word: 'finalise', done: false },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="ledgerT">
      <title id="ledgerT">A run log with four steps, basket, order and payment ticked and finalise still open. A lightning bolt strikes beside it and an arrow loops back to the top, labelled replay. The Pikku chameleon sits at the bottom.</title>
      <ellipse className="wash" cx="230" cy="190" rx="190" ry="150" />
      <path className="ink ink-fill" d="M90 40 L330 36 L334 316 L92 320 Z" />
      <path className="ink" d="M90 66 C 170 63, 250 66, 331 62" />
      <text className="hand" x="210" y="58" textAnchor="middle">run log</text>
      {rows.map((r) => (
        <g key={r.word}>
          <path className="ink" d={`M112 ${r.y} L136 ${r.y + 1} L135 ${r.y + 24} L113 ${r.y + 23} Z`} />
          {r.done && <path className="ink ink-clay" d={`M116 ${r.y + 12} L123 ${r.y + 19} L134 ${r.y + 4}`} />}
          <text className="hand" x="150" y={r.y + 20}>{r.word}</text>
          <path className="ink ink-thin" d={`M240 ${r.y + 16} C 260 ${r.y + 14}, 290 ${r.y + 17}, 312 ${r.y + 15}`} />
        </g>
      ))}
      <path className="ink ink-fill ink-clay" d="M380 120 L356 186 L376 186 L360 246 L404 168 L382 168 L400 120 Z" />
      <path className="ink ink-clay" d="M372 266 C 420 240, 440 120, 400 70 C 380 46, 356 40, 340 44 M352 34 L338 44 L352 54" />
      <text className="hand" x="436" y="300" textAnchor="middle">replay</text>
      <Pk x={2} y={300} width={84} height={84} color="var(--color-clay)" />
      <path className="ink ink-thin" d="M140 360 C 240 354, 360 364, 460 356" />
    </svg>
  )
}

type Row = { step: string; status: 'succeeded' | 'failed' | 'running' | 'compensated'; note?: string; cached?: boolean }
const LOG: Row[] = [
  { step: 'Validate basket', status: 'succeeded', cached: true },
  { step: 'Create order', status: 'succeeded', cached: true },
  { step: 'Process payment', status: 'failed', note: 'attempt 1: the provider timed out' },
  { step: 'Process payment', status: 'succeeded', note: 'attempt 2' },
  { step: 'Finalize', status: 'running' },
]
const UNWIND: Row[] = [{ step: 'Create order:compensate', status: 'compensated' }]

function Ledger() {
  return (
    <HowItWorks
      title="Take checkout."
      lede="The online-shop template’s checkout is a workflow of four steps: check the basket, create the order, take payment, finalise. Each step’s result goes into a run log in your database. If the process dies, the function runs again from the top, and steps already in the log hand back their stored result instead of running twice."
      note="the log is the workflow’s memory"
    >
      <figure className="sh-figure sh-ledger">
        <div className="sh-ledger-body">
          <p className="sh-ledger-cap">The function</p>
          <ol>
            <li><code>workflow.do('Validate basket', 'validateBasket')</code></li>
            <li><code>workflow.do('Create order', 'createOrderRecord')</code></li>
            <li><code>workflow.do('Process payment', 'chargeCard')</code></li>
            <li><code>workflow.do('Finalize', 'finalizeOrder')</code></li>
          </ol>
        </div>
        <div className="sh-ledger-crash" aria-hidden="true">
          <span className="note">process dies, then replays from the top</span>
        </div>
        <div className="sh-ledger-log">
          <p className="sh-ledger-cap">The run log</p>
          <table>
            <caption className="sr-only">Steps recorded for one run, with their status</caption>
            <thead><tr><th scope="col">Step</th><th scope="col">Status</th></tr></thead>
            <tbody>
              {LOG.map((r, i) => (
                <tr key={i}>
                  <td>
                    {r.step}
                    {r.note && <span className="sh-ledger-note">{r.note}</span>}
                    {r.cached && <span className="sh-ledger-cached">stored, not run again</span>}
                  </td>
                  <td><span className={`sh-status is-${r.status}`}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="sh-ledger-cap sh-ledger-cap-2">Give createOrderRecord a compensate, and a run that fails for good unwinds</p>
          <table>
            <caption className="sr-only">Undo steps recorded when a run fails</caption>
            <tbody>
              {UNWIND.map((r) => (
                <tr key={r.step}>
                  <td><code>{r.step}</code></td>
                  <td><span className={`sh-status is-${r.status}`}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <figcaption className="note">needs a workflow store and a lease service; the in-memory one forgets on restart</figcaption>
      </figure>
    </HowItWorks>
  )
}

export default function WorkflowPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Workflows"
            tagline="Crash halfway, carry on halfway."
            art={<LedgerArt />}
            note="steps that remember"
          >
            <Link to="/docs/wiring/workflows" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <Ledger />
          <ScrollStory
            id="what-it-does"
            title="Start one, and this happens."
            lede="From the first call to the last step, in the order the engine does it. Waiting, approvals and undo only apply once you use them."
            note="scroll, and follow the run"
            items={RUN}
          />
          <ScrollStory
            id="properties"
            alt
            variant="list"
            title="And you tune it with these."
            lede="Settings on the workflow, on each step, on approval gates and graph nodes, and the services it runs on."
            note="most of it is optional"
            items={PROPERTIES}
          />
          <section className="sh-band sh-page-limits" aria-label="Limits">
            <div className="sh-wrap">
              <Limits items={LIMITS} more={{ to: '/docs/wiring/workflows/configuration', label: 'Storage and queues in the docs' }} />
            </div>
          </section>
          <Close title="Then put an app in front of it.">
            <Link to="/core/apps" className="btn-ink">Web, desktop and mobile apps</Link>
            <Link to="/docs/wiring/workflows" className="btn-line">Workflows in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

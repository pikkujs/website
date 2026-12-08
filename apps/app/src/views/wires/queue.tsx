import React from 'react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { Limits } from '@/components/Story/Limits'
import { LIMITS, PROPERTIES, STORY } from './queue-page/content'
import './queue-page/queue.css'

/** Job tickets waiting in a lane, the next one sliding into the worker, and a loop back for another try. */
function LaneArt() {
  const tickets = [
    { x: 44, tilt: -4, id: '#43' },
    { x: 128, tilt: 3, id: '#42' },
    { x: 212, tilt: -2, id: '#41' },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="laneT">
      <title id="laneT">Three job tickets wait in a lane marked send-order-confirmation. The front one slides into a box marked fn, a tick says done, and an arrow loops from the box back to the lane, marked try again. The Pikku chameleon drops the jobs in.</title>
      <ellipse className="wash" cx="240" cy="220" rx="215" ry="135" />
      <path className="ink ink-thin" d="M26 230 C 120 226, 220 233, 318 228 M26 292 C 120 288, 220 295, 318 290" />
      <text className="mono" x="30" y="318" style={{ fontSize: 13 }}>send-order-confirmation</text>
      {tickets.map((t) => (
        <g key={t.id} transform={`rotate(${t.tilt} ${t.x + 32} 260)`}>
          <path className="ink ink-fill" d={`M${t.x} 240 L${t.x + 64} 238 L${t.x + 66} 282 L${t.x + 2} 284 Z`} />
          <path className="ink ink-thin ink-dash" d={`M${t.x + 18} 241 L${t.x + 19} 282`} />
          <text className="mono" x={t.x + 42} y="266" textAnchor="middle" style={{ fontSize: 12 }}>{t.id}</text>
        </g>
      ))}
      <path className="ink ink-clay" d="M290 260 C 310 258, 326 261, 346 260 M334 250 L348 260 L334 270" />
      <path className="ink ink-fill" d="M356 200 L456 197 L459 318 L358 321 Z" />
      <text className="fn" x="407" y="268" textAnchor="middle">fn</text>
      <path className="ink ink-clay" d="M406 190 C 404 128, 300 96, 222 150 M234 136 L220 152 L240 156" />
      <text className="hand hand-pig" x="320" y="112" textAnchor="middle">try again</text>
      <path className="ink ink-clay" d="M384 352 L398 366 L428 334" />
      <text className="hand" x="440" y="362">done</text>
      <Pk x={38} y={104} width={104} height={104} color="var(--color-clay)" />
    </svg>
  )
}

const BACKENDS = ['BullMQ on Redis', 'pg-boss on Postgres', 'NATS JetStream', 'SQS on AWS Lambda', 'Cloudflare Queues', 'Azure Storage queues', 'In memory, for development']

/** The job as a ticket: who wrote it, what it carries, who takes it, and the three ways it can end. */
function Ticket() {
  return (
    <HowItWorks
      title="Checkout doesn’t send the email. It leaves a note."
      lede="When an order is paid, finalizeOrder adds a job to the send-order-confirmation queue and returns. The job waits in your backend until a worker takes it and runs sendOrderConfirmation with what the job carries. The request that paid never waits for the email."
      note="the queue name is the whole contract"
    >
      <figure className="sh-figure sh-ticket">
        <div className="sh-ticket-row">
          <div className="sh-ticket-end">
            <p className="sh-ticket-cap">Adds it</p>
            <strong className="display">finalizeOrder</strong>
            <span>marks the order paid, clears the basket, adds the job</span>
          </div>
          <div className="sh-ticket-arrow" aria-hidden="true"><span className="note">add</span></div>
          <div className="sh-ticket-card">
            <p className="sh-ticket-cap">The job</p>
            <dl>
              <div><dt>queue</dt><dd><code>send-order-confirmation</code></dd></div>
              <div><dt>data</dt><dd><code>{'{ orderId, userId }'}</code></dd></div>
              <div><dt>trace</dt><dd>the one finalizeOrder was in</dd></div>
              <div><dt>user</dt><dd>only if signed</dd></div>
            </dl>
          </div>
          <div className="sh-ticket-arrow" aria-hidden="true"><span className="note">taken</span></div>
          <div className="sh-ticket-end is-fn">
            <Pk size={40} color="var(--color-clay)" />
            <p className="sh-ticket-cap">Runs it</p>
            <strong className="display">sendOrderConfirmation</strong>
            <span>checked and run like any call</span>
          </div>
        </div>
        <ul className="sh-ticket-ends" aria-label="How a job ends">
          <li><strong>It returns</strong><span>The job is completed.</span></li>
          <li className="is-retry"><strong>It throws, or calls queue.fail</strong><span>That attempt failed. The backend tries again while attempts remain.</span></li>
          <li className="is-drop"><strong>It calls queue.discard</strong><span>The job ends here, and is not tried again.</span></li>
        </ul>
        <div className="sh-hosts">
          <p className="note">the same worker runs on</p>
          <ul className="sh-chips">
            {BACKENDS.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </figure>
    </HowItWorks>
  )
}

export default function QueuePage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh sh-queue">
          <Hero
            title="Queues"
            tagline="Hand the slow part to a worker, and answer now."
            art={<LaneArt />}
            note="it gets done, just not while they wait"
          >
            <Link to="/docs/wiring/queue" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <Ticket />
          <ScrollStory
            id="what-it-does"
            title="Here is one job, from the note to the email."
            lede="From the moment finalizeOrder adds it to the moment the backend marks it done, in the order it happens."
            note="scroll, and follow the job"
            items={STORY}
          />
          <ScrollStory
            id="properties"
            alt
            variant="list"
            title="A name and a function is enough. Then you tune it."
            lede="On the wiring, on the worker that takes jobs, and on each job as it is added. Not every backend honours every worker setting; each item says which do."
            note="only name and func are needed"
            items={PROPERTIES}
          />
          <section className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} more={{ to: '/docs/wiring/queue', label: 'Queues in the docs' }} />
            </div>
          </section>
          <Close title="Work on demand, done. Next, work on a clock.">
            <Link to="/wires/cron" className="btn-ink">Next: scheduled tasks</Link>
            <Link to="/docs/wiring/queue" className="btn-line">Queues in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

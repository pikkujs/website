import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, STORY } from './queue-page/content'
import { QueueFigure } from './queue-page/Figure'

/** Job tickets waiting in a lane, the next one sliding into the worker, and a loop back for another try. */
function LaneArt() {
  const tickets = [
    { x: 44, tilt: -4, id: '#43' },
    { x: 128, tilt: 3, id: '#42' },
    { x: 212, tilt: -2, id: '#41' },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="laneT">
      <title id="laneT">Three job tickets wait in a lane marked send-order-confirmation. The front one slides into a box marked fn, a tick says done, and an arrow loops from the box back to the lane, marked try again.</title>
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
    </svg>
  )
}

export default function QueuePage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Queues"
            tagline="Hand the slow part to a worker, and answer now."
            art={<LaneArt />}
            note="it gets done, just not while they wait"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>
          <HowItWorks
            title="Hand off the slow part, and carry on."
            lede="When checkout marks an order paid, the shop does not make the buyer wait for an email. It adds a job, and a worker runs sendOrderConfirmation when it gets to it."
          >
            <QueueFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Follow that job from add to done."
            lede="What happens to one job, in order, from the function that adds it to the result you can read back."
            note="follow the job down"
            items={STORY}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="A name and a function make a worker. The rest is tuning."
            lede="On the wiring, on how the worker takes jobs, and on each job you add."
            note="each backend applies what it can"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="The slow work is out of the way.">
            <Link to="/wires/cron" className="btn-line">Scheduled tasks</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

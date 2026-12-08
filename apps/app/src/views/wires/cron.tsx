import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { PROPERTY_GROUPS, STORY } from './cron-page/content'
import { CronFigure } from './cron-page/Figure'

/** A wall clock at six, a calendar card with the cron line, and the call it makes. */
function ClockArt() {
  const cx = 176
  const cy = 196
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2
    const r1 = i % 3 === 0 ? 92 : 100
    const x1 = Math.round(cx + Math.sin(a) * r1)
    const y1 = Math.round(cy - Math.cos(a) * r1)
    const x2 = Math.round(cx + Math.sin(a) * 110) + 1
    const y2 = Math.round(cy - Math.cos(a) * 110) + 1
    return `M${x1} ${y1} L${x2} ${y2}`
  }).join(' ')
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="clockT">
      <title id="clockT">A wall clock with its hands at six o’clock. Beside it a calendar card reads 0 6 * * *, every morning, and an arrow runs from it into a box marked fn.</title>
      <ellipse className="wash" cx="240" cy="200" rx="215" ry="150" />
      <circle className="ink ink-fill" cx={cx} cy={cy} r="124" />
      <circle className="ink ink-thin" cx={cx} cy={cy} r="116" />
      <path className="ink ink-thin" d={ticks} />
      <path className="ink" d={`M${cx} ${cy} L${cx - 1} ${cy - 84}`} />
      <path className="ink ink-clay" d={`M${cx} ${cy} L${cx + 1} ${cy + 58}`} style={{ strokeWidth: 4 }} />
      <circle className="fill-pig" cx={cx} cy={cy} r="6" />
      <g transform="rotate(5 392 118)">
        <path className="ink ink-fill" d="M330 54 L452 58 L450 178 L328 175 Z" />
        <path className="ink ink-clay" d="M330 84 C 370 82, 410 86, 451 85" />
        <path className="ink ink-thin" d="M356 46 L357 66 M424 48 L425 68" />
        <text className="hand" x="390" y="77" textAnchor="middle">every morning</text>
        <text className="mono" x="390" y="132" textAnchor="middle" style={{ fontSize: 19 }}>0 6 * * *</text>
      </g>
      <path className="ink ink-clay" d="M398 190 C 402 214, 404 230, 404 248 M394 236 L404 250 L414 236" />
      <path className="ink ink-fill" d="M350 258 L456 255 L458 340 L352 343 Z" />
      <text className="fn" x="404" y="309" textAnchor="middle">fn</text>
    </svg>
  )
}

export default function CronPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Scheduled tasks"
            tagline="Give a function a time of day."
            art={<ClockArt />}
            note="five fields and a name"
          >
            <Link to="/docs/wiring/scheduled-tasks" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Some work starts because it is time."
            lede="The shop wants a sales report every morning. It gives dailySalesReport a schedule, and a clock does the calling."
          >
            <CronFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Follow one tick."
            lede="From the wiring to the line in the log, in the order it happens."
            note="follow the clock down"
            items={STORY}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="A task is three fields. Here are the others."
            lede="On the task, during a run, and for work that should happen once, later."
            note="name, schedule and func are needed"
            items={PROPERTY_GROUPS}
          />
          <Close mascot={false} title="Nobody has to remember to run it.">
            <Link to="/docs/wiring/scheduled-tasks" className="btn-line">Scheduled tasks in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

import React from 'react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { Limits } from '@/components/Story/Limits'
import { LIMITS, PROPERTIES, STORY } from './cron-page/content'
import './cron-page/cron.css'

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
      <title id="clockT">A wall clock with its hands at six o’clock. Beside it a calendar card reads 0 6 * * *, every morning, and an arrow runs from it into a box marked fn. The Pikku chameleon sits under the clock.</title>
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
      <Pk x={44} y={300} width={92} height={92} color="var(--color-clay)" />
    </svg>
  )
}

const FIELDS = [
  { value: '0', label: 'minute', read: 'on the hour' },
  { value: '6', label: 'hour', read: 'at six' },
  { value: '*', label: 'day of month', read: 'any day' },
  { value: '*', label: 'month', read: 'any month' },
  { value: '*', label: 'day of week', read: 'any weekday' },
]

const CLOCKS = ['In process, with @pikku/schedule', 'BullMQ on Redis', 'pg-boss on Postgres', 'NATS JetStream', 'EventBridge on AWS Lambda', 'Azure timer triggers', 'Cloudflare cron triggers']

/** The cron line read field by field, and what keeps the time. */
function Fields() {
  return (
    <HowItWorks
      title="Six in the morning, in five fields."
      lede="The shop sends itself a sales summary every morning. The schedule is a standard cron line: five fields, read left to right, minute first. Pikku hands that line to whatever keeps time, and at each match it runs dailySalesReport by name."
      note="nobody calls it, so it takes no input"
    >
      <figure className="sh-figure sh-cron">
        <div className="sh-cron-row">
          <ol className="sh-cron-fields" aria-label="The schedule 0 6 * * *, field by field">
            {FIELDS.map((f, i) => (
              <li key={i}>
                <code>{f.value}</code>
                <strong>{f.label}</strong>
                <span className="note">{f.read}</span>
              </li>
            ))}
          </ol>
          <div className="sh-cron-arrow" aria-hidden="true"><span className="note">every match</span></div>
          <div className="sh-cron-fn">
            <Pk size={40} color="var(--color-clay)" />
            <strong className="display">dailySalesReport</strong>
            <span>runs at 06:00, by the server’s clock</span>
          </div>
        </div>
        <div className="sh-cron-clocks">
          <p className="note">and the clock can be</p>
          <ul className="sh-chips">
            {CLOCKS.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </figure>
    </HowItWorks>
  )
}

export default function CronPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh sh-cronpage">
          <Hero
            title="Scheduled tasks"
            tagline="Give a function a time of day."
            art={<ClockArt />}
            note="five fields and a name"
          >
            <Link to="/docs/wiring/scheduled-tasks" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <Fields />
          <ScrollStory
            id="what-it-does"
            title="Here is one morning, tick by tick."
            lede="From wiring the task to writing down how the run went, in the order it happens."
            note="scroll, and follow the run"
            items={STORY}
          />
          <ScrollStory
            id="properties"
            alt
            variant="list"
            title="A name, a time and a function. That is most of it."
            lede="On the task, on the wire during a run, and on the scheduler service, for work that should happen once rather than on a timetable."
            note="only name, schedule and func are needed"
            items={PROPERTIES}
          />
          <section className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} more={{ to: '/docs/wiring/scheduled-tasks', label: 'Scheduled tasks in the docs' }} />
            </div>
          </section>
          <Close title="It runs on time now. Next, when the world says so.">
            <Link to="/wires/trigger" className="btn-ink">Next: triggers</Link>
            <Link to="/docs/wiring/scheduled-tasks" className="btn-line">Scheduled tasks in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

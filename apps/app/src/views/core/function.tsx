import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero, SectionHead } from '@/components/Story/Hero'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { PIPELINE, PROPERTY_SLIDES } from './function-page/content'
import './function-page/function.css'

/** A hammer coming down on a nail marked HTTP, more nails waiting in the plank. */
function HammerArt() {
  const nails = [
    { x: 84, top: 270, label: 'HTTP' },
    { x: 178, top: 248, label: 'queue' },
    { x: 262, top: 256, label: 'cron' },
    { x: 344, top: 244, label: 'MCP' },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="hammerT">
      <title id="hammerT">A hammer with fn on its handle coming down on a nail labelled HTTP. More nails labelled queue, cron and MCP wait in the plank.</title>
      <ellipse className="wash" cx="200" cy="170" rx="180" ry="118" />
      <g transform="rotate(-14 84 210)">
        <path className="ink ink-fill" d="M100 186 C 180 180, 300 170, 420 160 L422 186 C 300 196, 180 204, 100 210 Z" />
        <text className="fn" x="300" y="191" textAnchor="middle" transform="rotate(-4 300 186)">fn</text>
        <path className="ink ink-fill ink-clay" d="M56 150 L112 148 L114 250 L58 252 Z" />
        <path className="ink ink-clay" d="M58 150 C 50 130, 64 112, 78 106 M112 148 C 118 132, 112 116, 98 108" />
      </g>
      <path className="ink ink-clay" d="M40 262 L58 268 M44 286 L62 280 M120 286 L138 280 M124 262 L106 268" />
      <path className="ink ink-fill" d="M16 306 L464 300 L466 338 L18 344 Z" />
      <path className="ink ink-thin" d="M60 322 C 120 318, 180 326, 240 320 M280 328 C 330 324, 380 330, 430 322" />
      {nails.map((n) => (
        <g key={n.label}>
          <path className="ink" d={`M${n.x - 14} ${n.top} L${n.x + 14} ${n.top + 1} M${n.x} ${n.top + 1} L${n.x + 1} 305`} />
          <text className="hand" x={n.x} y="378" textAnchor="middle">{n.label}</text>
        </g>
      ))}
    </svg>
  )
}

type Way = { label: string; hint: string; to: string }
const PEOPLE: Way[] = [
  { label: 'HTTP', hint: 'routes and webhooks', to: '/wires/http' },
  { label: 'RPC', hint: 'your apps, typed', to: '/wires/rpc' },
  { label: 'WebSocket', hint: 'live channels', to: '/wires/websocket' },
  { label: 'CLI', hint: 'commands in a terminal', to: '/wires/cli' },
  { label: 'Gateway', hint: 'chat apps', to: '/wires/gateway' },
]
const MACHINES: Way[] = [
  { label: 'Queue', hint: 'background jobs', to: '/wires/queue' },
  { label: 'Cron', hint: 'on a schedule', to: '/wires/cron' },
  { label: 'Trigger', hint: 'outside events', to: '/wires/trigger' },
  { label: 'Workflow', hint: 'durable steps', to: '/wires/workflow' },
  { label: 'MCP', hint: 'AI clients', to: '/wires/mcp' },
  { label: 'AI agent', hint: 'as a tool', to: '/wires/agent' },
]

const ROW = 60
const GAP = 12
const WIRE_H = 420

/** Threads from each way in to the function, drawn to match the rows beside them. */
function Wires({ count, side }: { count: number; side: 'left' | 'right' }) {
  const stack = count * ROW + (count - 1) * GAP
  // the column's note sits above the boxes, so the boxes sit a little below the middle
  const top = (WIRE_H - stack) / 2 + 18
  const mid = WIRE_H / 2
  return (
    <svg className="sh-wires" viewBox={`0 0 88 ${WIRE_H}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const y = top + i * (ROW + GAP) + ROW / 2
        return (
          <path
            key={i}
            d={side === 'left' ? `M0 ${y} C 50 ${y}, 40 ${mid}, 88 ${mid}` : `M88 ${y} C 38 ${y}, 48 ${mid}, 0 ${mid}`}
          />
        )
      })}
    </svg>
  )
}

function Side({ note, ways, right }: { note: string; ways: Way[]; right?: boolean }) {
  return (
    <div className={`sh-side${right ? ' sh-side-right' : ''}`}>
      <p className="note sh-side-note">{note}</p>
      <ul className="sh-ways">
        {ways.map((w) => (
          <li key={w.to}>
            <Link to={w.to} className="sh-way">
              <strong>{w.label}</strong>
              <span>{w.hint}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CalledBy() {
  return (
    <section id="how-it-works" className="sh-band sh-alt" aria-labelledby="h-how">
      <div className="sh-wrap">
        <SectionHead
          id="h-how"
          title="It can be called by everything."
          lede="You write the function once. Each way in is a short wiring or a setting, and they all run the same code. A function that needs a signed-in user needs a way in that can identify one."
          note="each one opens its own page"
        />
        <div className="sh-fan">
          <Side note="from people and apps" ways={PEOPLE} />
          <Wires count={PEOPLE.length} side="left" />
          <div className="sh-core">
            <strong className="display">Your function</strong>
            <span className="note">same code, every time</span>
          </div>
          <Wires count={MACHINES.length} side="right" />
          <Side note="from machines and AI" ways={MACHINES} right />
        </div>
      </div>
    </section>
  )
}

export default function FunctionPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh fn-page">
          <Hero
            title="Functions"
            tagline="The hammer that makes everything look like a nail."
            art={<HammerArt />}
            note="write it once, hit it from anywhere"
          >
            <Link to="/docs/core-features/functions" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <CalledBy />
          <Timeline
            id="what-it-does"
            title="And it guarantees the checks."
            lede="Every call takes the same path, in this order, before and after your code. Checks you have not set up are skipped."
            note="follow the call down"
            items={PIPELINE}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="With lots of flags."
            lede="Everything you can set on a function, in five questions. Leave off what you don't need."
            note="all optional"
            items={PROPERTY_SLIDES}
          />
          <Close
            mascot={false}
            title="Who gets in is the next page."
            back={{ to: '/', label: 'Overview' }}
            next={{ to: '/core/better-auth', label: 'Better Auth' }}
          >
            <Link to="/docs/core-features/functions" className="btn-line">Functions in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

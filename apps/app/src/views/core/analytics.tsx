import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { JumpBar } from '@/components/Story/JumpBar'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, SETTING_GROUPS, STORY } from './analytics-page/content'
import { AnalyticsFigure } from './analytics-page/Figure'

/** A tally sheet of checkouts on the left; on the right the same calls drawn as a trace, one bar inside another. */
function TallyArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="anT">
      <title id="anT">A tally sheet headed checkout_completed with three groups of five strokes, beside a trace drawn as nested bars: completeCheckout, with a database query and a payment call inside it.</title>
      <ellipse className="wash" cx="240" cy="206" rx="222" ry="156" />
      {/* the tally */}
      <g transform="rotate(-4 130 200)">
        <path className="ink ink-fill" d="M40 76 L218 72 L222 318 L44 322 Z" />
        <text className="mono" x="130" y="108" textAnchor="middle" style={{ fontSize: 13 }}>checkout_completed</text>
        <path className="ink ink-thin" d="M58 122 L204 119" />
        {[0, 1, 2].map((row) => (
          <g key={row} transform={`translate(0 ${row * 56})`}>
            <path className="ink" d="M72 150 L74 188 M88 150 L89 188 M104 150 L106 188 M120 150 L121 188 M64 178 L130 160" />
            {row < 2 && <path className="ink" d="M150 150 L152 188 M166 150 L167 188" />}
          </g>
        ))}
      </g>
      {/* the trace */}
      <path className="ink ink-fill" d="M252 132 L446 128 L447 158 L253 161 Z" />
      <text className="mono" x="262" y="150" style={{ fontSize: 13 }}>completeCheckout</text>
      <path className="ink ink-fill" d="M276 176 L360 174 L361 202 L277 204 Z" />
      <text className="mono" x="284" y="193" style={{ fontSize: 12 }}>kysely</text>
      <path className="ink ink-fill ink-clay" d="M352 218 L440 216 L441 244 L353 246 Z" />
      <text className="mono" x="360" y="235" style={{ fontSize: 12 }}>payment</text>
      <path className="ink ink-dash" d="M252 270 L448 266" />
      <text className="hand" x="350" y="300" textAnchor="middle">same trace id</text>
      <path className="ink ink-clay" d="M226 220 C 236 214, 244 210, 250 200" />
    </svg>
  )
}

const JUMPS = [
  { id: 'how-it-works', label: 'How it works' },
  { id: 'what-it-does', label: 'A checkout' },
  { id: 'settings', label: 'Settings' },
  { id: 'good-to-know', label: 'Good to know' },
]

export default function AnalyticsPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Analytics and telemetry"
            tagline="Declare the events you count, record them from any function, and send them where you choose. Every call is also a trace you can export over OpenTelemetry."
            art={<TallyArt />}
            note="typed events, consent, OTLP"
          >
            <Link to="/docs/core-features/analytics" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <JumpBar label="Sections of this page" items={JUMPS} />
          <HowItWorks
            title="Follow one checkout from the function to the sinks."
            lede="The function says what happened. Pikku adds who, where and which trace, and hands the record to every sink that asked for that event."
          >
            <AnalyticsFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="A finished checkout, counted."
            lede="From the declaration to a record a sink receives, then the browser’s side, and the trace beside it."
            note="follow checkout_completed"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="The client, identity, sinks and telemetry."
            lede="What the browser client takes, how a visitor is identified, where records go, and the variables that send telemetry."
            note="all optional"
            items={SETTING_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="Count what happened, and see what every call did.">
            <Link to="/deploy/standalone" className="btn-line">Ship it standalone</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { PROPERTY_GROUPS, RUN } from './workflow-page/content'
import { WorkflowFigure } from './workflow-page/Figure'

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
      <title id="ledgerT">A run log with four steps, basket, order and payment ticked and finalise still open. A lightning bolt strikes beside it and an arrow loops back to the top, labelled replay.</title>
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
      <path className="ink ink-thin" d="M140 360 C 240 354, 360 364, 460 356" />
    </svg>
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
          <HowItWorks
            title="Some work has to finish, however long it takes."
            lede="Checkout is four steps, and one of them charges a card. As a workflow, each step is written down, so a crash picks up where it stopped."
          >
            <WorkflowFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Follow one run."
            lede="What happens to a run, in order, and what it can do on the way."
            note="follow the run down"
            items={RUN}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="Steps are enough to start. Here is the rest."
            lede="On the workflow, on each step and its function, on approval gates, on graph nodes and on the services underneath."
            note="all optional"
            items={PROPERTY_GROUPS}
          />
          <Close mascot={false} title="A crash is no longer the end of the story.">
            <Link to="/docs/wiring/workflows" className="btn-line">Workflows in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

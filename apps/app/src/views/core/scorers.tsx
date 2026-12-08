import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { SETTING_GROUPS, STORY } from './scorers-page/content'
import { ScorersFigure } from './scorers-page/Figure'

/** An answer sheet marked in the margin: a tick from a ruler, and a grade written by hand. */
function MarkedArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="scT">
      <title id="scT">A sheet with the assistant's answer, the blue mug is twelve pounds, is marked in the margin. A ruler beside it has a tick for the price check, and a handwritten 0.9 is circled at the foot.</title>
      <ellipse className="wash" cx="240" cy="200" rx="220" ry="150" />
      <path className="ink ink-fill" d="M90 40 L330 34 L336 360 L94 366 Z" />
      <path className="ink ink-thin" d="M150 38 L154 364" />
      <path className="ink ink-thin" d="M170 96 C 220 94, 270 98, 310 95 M170 132 C 210 130, 250 134, 296 131 M170 210 C 220 208, 260 212, 304 209 M170 246 C 200 244, 240 248, 270 245" />
      <text className="mono" x="232" y="176" textAnchor="middle">the blue mug is £12</text>
      <path className="ink ink-clay" d="M262 186 C 278 184, 292 188, 308 185" />
      <path className="ink ink-clay" d="M108 162 L118 174 L138 148" />
      <g transform="rotate(8 400 200)">
        <path className="ink ink-fill" d="M372 70 L410 69 L414 330 L376 331 Z" />
        <path className="ink ink-thin" d="M374 100 L390 100 M374 130 L396 130 M374 160 L390 160 M374 190 L396 190 M374 220 L390 220 M374 250 L396 250 M374 280 L390 280" />
      </g>
      <ellipse className="ink ink-clay" cx="236" cy="316" rx="40" ry="24" />
      <text className="hand" x="236" y="324" textAnchor="middle">0.9</text>
      <text className="hand" x="70" y="140" textAnchor="middle">checked</text>
    </svg>
  )
}

export default function ScorersPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Scorers & Judges"
            tagline="Grade what your agents answer, with code or with a model, on a sample of live runs and in tests."
            art={<MarkedArt />}
            note="graded after it answers"
          >
            <Link to="/docs/core-features/scenarios" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="The answer goes out first. Then it is marked."
            lede="A scorer is code that reads a finished agent run and returns a score from 0 to 1. A judge is a scorer whose grade comes from a model. Each grades a share of live runs from a queue, and the same scorer can grade a run in a test."
          >
            <ScorersFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Here is the shop assistant quoting a price."
            lede="The two scorers the shop declares, how the assistant picks them up, and what happens to one answer."
            note="follow the £12"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="Every scorer, code scorers and judges."
            lede="What each kind takes."
            note="that is the whole set"
            items={SETTING_GROUPS}
          />
          <Close
            mascot={false}
            title="The answers are graded. Next, put it on a machine of your own."
          >
            <Link to="/deploy/standalone" className="btn-ink">Standalone</Link>
            <Link to="/wires/agent" className="btn-line">AI agents</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

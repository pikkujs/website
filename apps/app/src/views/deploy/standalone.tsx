import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, STORY } from './standalone-page/content'
import { StandaloneFigure } from './standalone-page/Figure'

/** A slightly wonky box, as if drawn freehand. */
const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} L${x + w} ${y} L${x + w - 1} ${y + h} L${x + 1} ${y + h - 1} Z`

/** One file, cut open to show what is packed inside, carried over to a small machine. */
function StandaloneHeroArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="standaloneT">
      <title id="standaloneT">One file opened up to show the API, the web app, the cron and queue workers and the SQLite database packed inside it, with a dashed arrow carrying it to a small machine.</title>
      <ellipse className="wash" cx="230" cy="312" rx="210" ry="70" />
      {/* the file, with a folded corner */}
      <path className="ink ink-fill ink-clay" d="M34 40 L196 38 L236 78 L234 352 L36 351 Z" />
      <path className="ink ink-clay" d="M196 39 L197 78 L235 79" />
      <text className="mono" x="54" y="68">your-app</text>
      {/* what is packed inside */}
      <path className="ink ink-fill" d={box(56, 96, 158, 46)} />
      <text className="label" x="72" y="124">API <tspan style={{ fontWeight: 400 }}>· every function</tspan></text>
      <path className="ink ink-fill" d={box(56, 156, 158, 46)} />
      <text className="label" x="72" y="184">web app <tspan style={{ fontWeight: 400 }}>· your dist</tspan></text>
      <path className="ink ink-fill" d={box(56, 216, 158, 46)} />
      <text className="label" x="72" y="244">cron · queues</text>
      <path className="ink ink-fill" d={box(56, 276, 158, 46)} />
      <text className="label" x="72" y="304">SQLite or Postgres</text>
      {/* carried across */}
      <path className="ink ink-clay ink-dash" d="M248 206 C 290 168, 330 170, 352 214" />
      <path className="ink ink-clay" d="M342 206 L353 216 L357 202" />
      <text className="hand" x="300" y="160" textAnchor="middle">copy it, run it</text>
      {/* the machine */}
      <path className="ink ink-fill" d={box(300, 250, 150, 96)} />
      <path className="ink ink-thin" d="M318 274 L432 273 M318 292 L432 293 M318 310 L392 309" />
      <path className="ink" d="M420 326 L424 327 M406 326 L410 327" />
      <text className="hand" x="375" y="378" textAnchor="middle">any machine</text>
    </svg>
  )
}

export default function StandaloneDeployPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Standalone"
            tagline="Your API and your web app, compiled into one file with its database support. Copy it to a machine and run it."
            art={<StandaloneHeroArt />}
            note="no cloud account needed"
          >
            <Link to="/docs/deploy" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="The whole shop, in one file."
            lede="One command takes every function, the web app you already built and your migrations, and compiles them into a single Bun executable. You copy it to a machine and run it."
          >
            <StandaloneFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Follow the shop into the file."
            lede="What happens when you run the build, in order, and what the binary does once it is on a machine."
            note="follow the build down"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="With a handful of settings."
            lede="What you run when you build, what you set in pikku.config.json, and what the machine running it reads from its environment."
            note="most have good defaults"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="One file to copy, one file to run.">
            <Link to="/docs/deploy" className="btn-line">Deploying in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

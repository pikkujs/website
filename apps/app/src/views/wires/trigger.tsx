import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, STORY } from './trigger-page/content'
import { TriggerFigure } from './trigger-page/Figure'

/** A bell on a long pull-cord: the warehouse outside the wall tugs it. */
function BellArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="bellT">
      <title id="bellT">A shop bell hangs inside a dashed wall. Its cord runs out through the wall to a warehouse crate marked stock 3, which tugs it. The cord carries a tag reading low-stock.</title>
      <ellipse className="wash" cx="250" cy="200" rx="210" ry="150" />
      {/* the wall of your app */}
      <path className="ink ink-dash" d="M190 30 C 192 140, 188 260, 191 370" />
      <text className="hand" x="206" y="58">your app</text>
      {/* warehouse crate outside */}
      <path className="ink ink-fill" d="M36 214 L148 210 L152 318 L40 322 Z" />
      <path className="ink ink-thin" d="M40 246 L150 243 M42 284 L151 281" />
      <text className="mono" x="94" y="270" textAnchor="middle" style={{ fontSize: 15 }}>stock: 3</text>
      <text className="hand" x="94" y="350" textAnchor="middle">warehouse</text>
      {/* the cord, from the crate through the wall to the bell */}
      <path className="ink ink-clay" d="M120 210 C 140 150, 230 120, 300 112 C 330 109, 348 104, 352 92" />
      <g transform="rotate(-8 236 150)">
        <path className="ink ink-fill" d="M206 136 L272 134 L274 160 L208 162 Z" />
        <text className="mono" x="240" y="153" textAnchor="middle" style={{ fontSize: 12 }}>low-stock</text>
      </g>
      {/* the bell */}
      <path className="ink" d="M352 60 C 353 70, 352 78, 353 86" />
      <path className="ink ink-fill ink-clay" d="M316 172 C 318 128, 330 92, 354 90 C 380 92, 392 128, 394 172 C 380 178, 330 178, 316 172 Z" />
      <path className="ink" d="M306 176 C 330 184, 384 184, 404 175" />
      <circle className="ink ink-fill" cx="355" cy="190" r="9" />
      <path className="ink ink-thin" d="M414 120 C 426 128, 430 142, 426 156 M430 104 C 448 120, 452 148, 442 170" />
      <path className="ink ink-thin" d="M294 120 C 284 128, 280 142, 284 156" />
      <path className="ink ink-thin" d="M220 360 C 300 354, 380 362, 460 356" />
    </svg>
  )
}

export default function TriggerPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Triggers"
            tagline="When something out there happens, run a function in here."
            art={<BellArt />}
            note="a name, and something that pulls it"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>
          <HowItWorks
            title="Something happens outside, and a function runs."
            lede="The shop wants to know when a mug is running out. A trigger gives that event a name and a function, and whatever notices it fires the name."
          >
            <TriggerFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Follow a listening trigger from boot to shutdown."
            lede="A source that holds a subscription open, in the order Pikku runs it."
            note="follow the event down"
            items={STORY}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="Two wirings make a trigger. Here is all they can say."
            lede="On the trigger, on a source that listens, on a webhook source and on the services that run them."
            note="name and func are enough to start"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="The event arrives, and your function is already there.">
            <Link to="/wires/workflow" className="btn-line">Workflows</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

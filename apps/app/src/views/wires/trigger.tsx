import React from 'react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { Limits } from '@/components/Story/Limits'
import { LIMITS, LISTEN, PROPERTIES, PUSHED, STORY } from './trigger-page/content'
import './trigger-page/trigger.css'

/** A bell on a long pull-cord: the warehouse outside the wall tugs it, and the chameleon answers. */
function BellArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="bellT">
      <title id="bellT">A shop bell hangs inside a dashed wall. Its cord runs out through the wall to a warehouse crate marked stock 3, which tugs it. The cord carries a tag reading low-stock, and the Pikku chameleon sits under the bell, ready to answer.</title>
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
      <Pk x={306} y={228} width={104} height={104} color="var(--color-clay)" />
      <path className="ink ink-thin" d="M220 360 C 300 354, 380 362, 460 356" />
    </svg>
  )
}

export default function TriggerPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh tg-page">
          <Hero
            title="Triggers"
            tagline="When something out there happens, run a function in here."
            art={<BellArt />}
            note="a name, and something that pulls it"
          >
            <Link to="/docs/wiring/triggers" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="A trigger is a name. Something outside pulls it."
            lede="The shop wants to know when an item runs low. onLowStock is wired to the trigger named low-stock. What pulls it is wired apart: a source that holds a subscription open, or a webhook the warehouse posts to. Either way, onLowStock just gets the event."
            note="the function never knows which"
          >
            <div className="tg-paths">
              <div>
                <h3 className="display tg-path-h">A source that listens</h3>
                <Flow title="A listening source firing the low-stock trigger" stages={LISTEN} />
              </div>
              <div>
                <h3 className="display tg-path-h">Or a webhook that is posted to</h3>
                <Flow title="A webhook delivery queued for the trigger" stages={PUSHED} note="if onLowStock fails here, the queue tries again" />
              </div>
            </div>
          </HowItWorks>
          <ScrollStory
            id="what-it-does"
            title="Here is a listening trigger, from boot to shutdown."
            lede="The order the trigger service runs things in, for a source that holds its subscription open."
            note="scroll, and follow one event"
            items={STORY}
          />
          <ScrollStory
            id="properties"
            alt
            variant="list"
            title="Two names and a function get it going. There is more you can say."
            lede="On the trigger, on a listening source, on a webhook source, and on the services that run them."
            note="name and func are all a trigger needs"
            items={PROPERTIES}
          />
          <section className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} />
            </div>
          </section>
          <Close title="Events come in. Next, so do people talking.">
            <Link to="/wires/gateway" className="btn-ink">Next: chat gateways</Link>
            <Link to="/docs/wiring/triggers" className="btn-line">Triggers in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

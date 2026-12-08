import React from 'react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { Limits } from '@/components/Story/Limits'
import { FLOW, LIMITS, PROPERTIES, STORY, TRANSPORTS } from './gateway-page/content'
import './gateway-page/gateway.css'

/** Speech bubbles from three places funnel into one function, and one reply bubble goes back out. */
function BubblesArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="bubT">
      <title id="bubT">Three speech bubbles, labelled slack, web chat and your own adapter, each say something different. Their tails all point into one box marked fn. A reply bubble saying on its way comes back out of the box, and the Pikku chameleon sits beside it.</title>
      <ellipse className="wash" cx="240" cy="200" rx="215" ry="155" />
      <path className="ink ink-fill" d="M18 46 L188 42 L190 96 L92 98 L74 118 L76 98 L20 100 Z" />
      <text className="hand" x="104" y="77" textAnchor="middle" style={{ fontSize: 19 }}>where is my order?</text>
      <path className="ink ink-fill" d="M6 160 L176 156 L178 208 L60 210 L44 230 L46 210 L8 212 Z" />
      <text className="hand" x="92" y="189" textAnchor="middle" style={{ fontSize: 19 }}>do you ship to Oslo?</text>
      <path className="ink ink-fill" d="M40 276 L170 272 L172 322 L94 324 L78 344 L80 324 L42 326 Z" />
      <text className="hand" x="106" y="304" textAnchor="middle" style={{ fontSize: 19 }}>cancel it please</text>
      <text className="label" x="196" y="40">slack</text>
      <text className="label" x="186" y="150">web chat</text>
      <text className="label" x="60" y="266">your own adapter</text>
      <path className="ink ink-clay" d="M180 92 C 220 110, 250 150, 276 178 M264 172 L278 180 L274 165" />
      <path className="ink ink-clay" d="M182 186 C 210 190, 236 196, 270 199 M258 191 L272 199 L258 207" />
      <path className="ink ink-clay" d="M176 300 C 214 280, 248 250, 274 222 M262 226 L276 220 L274 235" />
      <path className="ink ink-fill" d="M282 154 L382 150 L384 248 L284 252 Z" />
      <text className="fn" x="333" y="212" textAnchor="middle">fn</text>
      <path className="ink ink-fill ink-clay" d="M300 286 L452 282 L454 334 L404 336 L392 356 L388 336 L302 338 Z" />
      <text className="hand" x="378" y="317" textAnchor="middle">on its way!</text>
      <path className="ink ink-clay" d="M346 254 C 350 266, 360 272, 372 278 M358 280 L373 279 L366 266" />
      <Pk x={384} y={58} width={88} height={88} color="var(--color-clay)" />
    </svg>
  )
}

/** A small drawn arrow for each transport: into your app, both ways, or out from it. */
function Direction({ dir }: { dir: 'in' | 'both' | 'out' }) {
  return (
    <svg className="gw-dir" viewBox="0 0 120 44" aria-hidden="true">
      <text className="label" x="2" y="14" style={{ fontSize: 13 }}>them</text>
      <text className="label" x="118" y="14" textAnchor="end" style={{ fontSize: 13 }}>you</text>
      {dir !== 'out' && <path className="ink ink-clay" d="M10 30 C 40 27, 80 33, 108 30 M98 23 L109 30 L98 37" />}
      {dir === 'out' && <path className="ink ink-clay" d="M110 30 C 80 33, 40 27, 12 30 M22 23 L11 30 L22 37" />}
      {dir === 'both' && <path className="ink ink-clay" d="M21 23 L10 30 L21 37" />}
    </svg>
  )
}

export default function GatewayPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh gw-page">
          <Hero
            title="Chat gateways"
            tagline="Answer people where they already talk."
            art={<BubblesArt />}
            note="one handler, every chat"
          >
            <Link to="/docs/wiring/gateway" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Every platform talks differently. Your function hears one voice."
            lede="The shop wires a web chat at /chat to handleChatMessage. An adapter sits between each platform and the function: it reads the platform’s own payload into one message shape, and sends the reply back in the platform’s own way."
            note="the adapter does the translating"
          >
            <Flow title="One chat message from arrival to reply" stages={FLOW} />
            <ul className="gw-transports" aria-label="The three ways a message gets in">
              {TRANSPORTS.map((t) => (
                <li key={t.type}>
                  <code>{t.type}</code>
                  <Direction dir={t.dir} />
                  <div>
                    <strong>{t.who}</strong>
                    <p>{t.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </HowItWorks>
          <ScrollStory
            id="what-it-does"
            title="Here is a message posted to a webhook gateway, all the way through."
            lede="In the order Pikku handles it. A WebSocket gateway and a listener follow the same steps from the parse onwards."
            note="scroll, and follow the message"
            items={STORY}
          />
          <ScrollStory
            id="properties"
            alt
            variant="list"
            title="A transport, an adapter and a handler. There is more you can say."
            lede="On the gateway, on the adapter, inside the handler, and on what runs it."
            note="the handler stays the same throughout"
            items={PROPERTIES}
          />
          <section className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} />
            </div>
          </section>
          <Close title="People can talk to it now. Next, so can an agent.">
            <Link to="/wires/agent" className="btn-ink">Next: AI agents</Link>
            <Link to="/docs/wiring/gateway" className="btn-line">Gateways in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

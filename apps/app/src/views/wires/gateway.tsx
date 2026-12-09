import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, STORY } from './gateway-page/content'
import { GatewayFigure } from './gateway-page/Figure'

/** Speech bubbles from three places funnel into one function, and one reply bubble goes back out. */
function BubblesArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="bubT">
      <title id="bubT">Three speech bubbles, labelled slack, web chat and your own adapter, each say something different. Their tails all point into one box marked fn. A reply bubble saying on its way comes back out of the box.</title>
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
    </svg>
  )
}

export default function GatewayPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Chat gateways"
            tagline="Answer people where they already talk."
            art={<BubblesArt />}
            note="one handler, every chat"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>
          <HowItWorks
            title="A chat message is a call with a reply."
            lede="A shopper asks about an order in a chat app. An adapter reads the platform’s format, one function answers, and the reply goes back to the same person."
          >
            <GatewayFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Follow one message and its answer."
            lede="A webhook gateway, in the order Pikku handles each message."
            note="follow the message down"
            items={STORY}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="One wiring per platform. One function for all of them."
            lede="On the wiring, on the adapter, inside the handler and when you run it."
            note="name, type, adapter and func are needed"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="Your function now answers in a chat.">
            <Link to="/docs/wiring/gateway/slack" className="btn-line">The Slack adapter</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

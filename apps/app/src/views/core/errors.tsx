import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { JumpBar } from '@/components/Story/JumpBar'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, JUMPS, STORY, WIRE_GROUPS } from './errors-page/content'
import { ErrorsFigure } from './errors-page/Figure'
import { Statuses } from './errors-page/Statuses'

/** A function sheet drops an error tag on a string, and the tag is stamped with the status it answers. */
function StampArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="erT">
      <title id="erT">A function sheet, addCupsToBasket, asked for three cups with two on the shelf. A tag tied to it on a string reads NotEnoughStockError, and a round rubber stamp beside the tag reads 409.</title>
      <ellipse className="wash" cx="240" cy="200" rx="222" ry="160" />
      {/* the function */}
      <g transform="rotate(-3 140 130)">
        <path className="ink ink-fill" d="M40 52 L224 48 L227 206 L42 210 Z" />
        <text className="mono" x="133" y="86" textAnchor="middle" style={{ fontSize: 14 }}>addCupsToBasket</text>
        <path className="ink ink-thin" d="M60 102 L208 99" />
        <text className="hand" x="133" y="138" textAnchor="middle">3 cups asked for</text>
        <text className="hand" x="133" y="172" textAnchor="middle">2 on the shelf</text>
      </g>
      {/* the string and the tag */}
      <path className="ink ink-thin" d="M196 208 C 206 246, 186 262, 198 286" />
      <g transform="rotate(6 220 314)">
        <path className="ink ink-fill ink-clay" d="M120 288 L300 284 L322 310 L301 338 L121 342 Z" />
        <circle className="ink ink-thin" cx="300" cy="311" r="5" />
        <text className="mono" x="208" y="318" textAnchor="middle" style={{ fontSize: 14 }}>NotEnoughStockError</text>
      </g>
      {/* the stamp */}
      <g transform="rotate(-10 376 168)">
        <circle className="ink ink-clay" cx="376" cy="168" r="66" />
        <circle className="ink ink-clay ink-thin" cx="376" cy="168" r="54" />
        <text className="er-stamp" x="376" y="190" textAnchor="middle">409</text>
      </g>
      <path className="ink ink-clay ink-dash" d="M318 290 C 352 270, 372 252, 374 240" />
      <text className="hand" x="376" y="64" textAnchor="middle">addError picks the number</text>
    </svg>
  )
}

export default function ErrorsPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Errors"
            tagline="Throw a class and the caller gets its status. A 404 for what is not there, a 409 for what clashes, and a status of your own for what only your shop can get wrong."
            art={<StampArt />}
            note="HTTP, WebSocket, MCP, queues, workflows"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
            <a href="#statuses" className="btn-line">Every status</a>
          </Hero>
          <JumpBar label="Sections of this page" items={JUMPS} />
          <HowItWorks
            title="Follow one refused basket from the throw to the screen."
            lede="A shopper asks for three cappuccino cups and two are left. The function throws NotEnoughStockError, Pikku looks up the status it was registered with, and the caller gets a 409 with the message and how many are in stock."
          >
            <ErrorsFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Three cups, two on the shelf."
            lede="Which class to throw, how to add your own, and how much of it the caller sees."
            note="follow the 409"
            items={STORY}
          />
          <Statuses />
          <Timeline
            id="wires"
            alt
            grouped
            title="The same throw, from each way in."
            lede="Over HTTP an error is a status. Elsewhere it is a message on a socket, a JSON-RPC code, or a retry."
            note="one error, five callers"
            items={WIRE_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="Throw what went wrong. The caller gets the status it means.">
            <Link to="/core/middleware" className="btn-line">Catch errors in middleware</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

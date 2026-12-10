import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, STORY } from './http-page/content'
import { HttpFigure } from './http-page/Figure'

/** A letter addressed to a route, posted into a function. */
function LetterArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="letterT">
      <title id="letterT">An envelope addressed POST /orders/:id/cancel travels into a box marked fn, and a reply marked 200 comes back out.</title>
      <ellipse className="wash" cx="240" cy="190" rx="210" ry="140" />
      <g transform="rotate(-6 150 150)">
        <path className="ink ink-fill" d="M40 92 L262 88 L266 214 L44 218 Z" />
        <path className="ink" d="M42 94 L152 160 L264 90" />
        <path className="ink ink-clay ink-fill" d="M212 102 L250 101 L251 140 L213 141 Z" />
        <text className="mono" x="54" y="196" style={{ fontSize: 13.5 }}>POST /orders/:id/cancel</text>
      </g>
      <path className="ink ink-clay" d="M276 170 C 300 168, 312 172, 330 176 M318 166 L332 176 L318 186" />
      <path className="ink ink-fill" d="M340 128 L452 126 L454 232 L342 234 Z" />
      <text className="fn" x="397" y="190" textAnchor="middle">fn</text>
      <path className="ink ink-clay" d="M396 242 C 394 270, 360 290, 300 296 M312 286 L298 296 L312 306" />
      <path className="ink ink-fill" d="M160 270 L292 268 L294 326 L162 328 Z" />
      <text className="mono" x="227" y="304" textAnchor="middle" style={{ fontSize: 18 }}>200 OK</text>
    </svg>
  )
}

export default function HttpPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="HTTP"
            tagline="Give a function an address."
            art={<LetterArt />}
            note="a method and a route, and that is the wiring"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>
          <HowItWorks
            title="Give cancelOrder a route, and a request finds it."
            lede="The shop wires cancelOrder to POST /orders/:orderId/cancel. The path, the query string and the body are three places a caller can put data. Pikku folds them into the one input the function declares, checks it, and turns whatever comes back into a response."
          >
            <HttpFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Here is that request, all the way through."
            lede="One cancel request, in the order Pikku handles it, from your server handing it over to the status code that goes back."
            note="follow the request down"
            items={STORY}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="The route took one line. There is more you can say."
            lede="On a route, on a group of routes, across the app, and on the server that hosts it."
            note="only method, route and func are needed"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="A route answers once. A channel stays open.">
            <Link to="/wires/websocket" className="btn-line">WebSockets</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

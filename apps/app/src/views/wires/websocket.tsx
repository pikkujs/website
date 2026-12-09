import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, STORY } from './websocket-page/content'
import { RealtimeFigure } from './websocket-page/Figure'

/** A function pins a note to a topic, and two open pages hear it: one over a stream, one over a socket. */
function NoticeArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="noticeT">
      <title id="noticeT">A box marked fn pins a note labelled order:o_1 to a board. Two open browser windows hear it, one over SSE and one over a WebSocket, and both now read shipped.</title>
      <ellipse className="wash" cx="240" cy="200" rx="215" ry="150" />
      {/* the publisher */}
      <path className="ink ink-fill" d="M34 64 L142 60 L145 146 L36 150 Z" />
      <text className="fn" x="90" y="114" textAnchor="middle">fn</text>
      <text className="hand" x="88" y="44" textAnchor="middle">it shipped!</text>
      <path className="ink ink-clay" d="M150 112 C 170 126, 178 140, 186 158 M174 152 L187 160 L190 145" />
      {/* the topic, pinned */}
      <g transform="rotate(-4 250 200)">
        <path className="ink ink-fill" d="M176 160 L318 156 L322 244 L178 248 Z" />
        <path className="ink ink-clay ink-fill" d="M242 150 C 248 144, 256 146, 257 153 C 258 160, 248 163, 244 159 C 240 156, 240 153, 242 150 Z" />
        <text className="mono" x="249" y="196" textAnchor="middle" style={{ fontSize: 16 }}>order:o_1</text>
        <text className="hand" x="249" y="228" textAnchor="middle">shipped</text>
      </g>
      {/* two listeners */}
      <path className="ink ink-fill" d="M346 40 L462 38 L464 132 L348 134 Z" />
      <path className="ink ink-thin" d="M348 58 C 390 56, 430 57, 463 55" />
      <path className="ink ink-thin ink-fill" d="M372 80 L438 79 L439 108 L373 109 Z" />
      <text className="hand hand-pig" x="406" y="101" textAnchor="middle">shipped</text>
      <path className="ink ink-fill" d="M350 266 L466 264 L468 356 L352 358 Z" />
      <path className="ink ink-thin" d="M352 284 C 394 282, 434 283, 467 281" />
      <path className="ink ink-thin ink-fill" d="M376 306 L442 305 L443 334 L377 335 Z" />
      <text className="hand hand-pig" x="410" y="327" textAnchor="middle">shipped</text>
      {/* ripples out to them */}
      <path className="ink ink-clay ink-dash" d="M318 176 C 330 150, 336 130, 344 104" />
      <path className="ink ink-clay ink-dash" d="M320 228 C 332 250, 338 270, 348 292" />
      <text className="mono" x="300" y="128" style={{ fontSize: 12 }}>SSE</text>
      <text className="mono" x="298" y="292" style={{ fontSize: 12 }}>ws</text>
      <path className="ink ink-thin" d="M40 378 C 160 372, 300 382, 460 374" />
    </svg>
  )
}

export default function WebSocketPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Realtime"
            tagline="When something changes, every open page hears it."
            art={<NoticeArt />}
            note="WebSockets, channels and server-sent events"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>
          <HowItWorks
            title="Listening and telling meet at a topic."
            lede="A page that wants to follow order o_1 asks a subscribe function, which checks who is asking and answers with a topic. When the order ships, the function that ships it publishes to that topic, and the event hub passes it to everyone following it."
          >
            <RealtimeFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Follow one socket from open to close."
            lede="The shop’s order-status channel, in the order Pikku handles it: the socket opens, the page asks to follow an order, the order ships, and the news arrives."
            note="follow the socket down"
            items={STORY}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="A channel needs a name and a route. The rest is up to you."
            lede="On the channel, around its messages, inside the functions it runs, on the event hub and on the client that connects."
            note="only name and route are needed"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="Nobody has to poll for the news.">
            <Link to="/clients/sdks" className="btn-line">The typed WebSocket client</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

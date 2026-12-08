import React from 'react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { Limits } from '@/components/Story/Limits'
import { LIMITS, PROPERTIES, STORY } from './websocket-page/content'
import './websocket-page/websocket.css'

/** A function pins a note to a topic, and two open pages hear it: one over a stream, one over a socket. */
function NoticeArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="noticeT">
      <title id="noticeT">A box marked fn pins a note labelled order:o_1 to a board. Two open browser windows hear it, one over SSE and one over a WebSocket, and both now read shipped. The Pikku chameleon watches from below.</title>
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
      <Pk x={60} y={262} width={110} height={110} color="var(--color-clay)" />
      <path className="ink ink-thin" d="M40 378 C 160 372, 300 382, 460 374" />
    </svg>
  )
}

/** The mechanism: asking to listen and publishing both meet at a topic, and the hub hands the event to everyone on it. */
function Hub() {
  return (
    <figure className="sh-figure rt-hub">
      <div className="rt-card rt-ask">
        <strong>The page asks to listen</strong>
        <span>over a stream</span>
        <code>GET /orders/o_1/events</code>
        <span>or on a socket</span>
        <code>{"{ type: 'subscribe', orderId: 'o_1' }"}</code>
        <ul className="sh-chips"><li>a subscribe function checks it</li></ul>
      </div>
      <div className="rt-card rt-tell">
        <strong>Something changes</strong>
        <span>the function that ships the order publishes</span>
        <code>{"order:o_1  { status: 'shipped' }"}</code>
        <ul className="sh-chips"><li>any function: a route, a job, a step</li></ul>
      </div>
      <span className="rt-arrow rt-a1" aria-hidden="true"><span className="note">returns order:o_1</span></span>
      <span className="rt-arrow rt-a2" aria-hidden="true"><span className="note">publish</span></span>
      <span className="rt-arrow rt-amob" aria-hidden="true"><span className="note">both meet at the topic</span></span>
      <div className="rt-card rt-centre">
        <Pk size={44} color="var(--color-clay)" />
        <strong className="display">event hub</strong>
        <code>order:o_1</code>
        <span>everyone following it</span>
      </div>
      <span className="rt-arrow rt-a3" aria-hidden="true"><span className="note">delivered</span></span>
      <ul className="rt-card rt-ears" aria-label="Who hears it">
        <li><strong>The order page</strong><span>an SSE stream</span></li>
        <li><strong>The phone app</strong><span>a WebSocket channel</span></li>
        <li><strong>Another server</strong><span>through a relay, to its own listeners</span></li>
      </ul>
      <figcaption className="note">the client never names the topic; the server works it out</figcaption>
    </figure>
  )
}

const HOSTS = ['Node with ws', 'Express', 'Fastify', 'uWebSockets', 'Bun', 'AWS Lambda', 'Cloudflare']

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
            <Link to="/docs/wiring/channels" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Listening and telling meet at a topic."
            lede="A page that wants to follow order o_1 asks a subscribe function, which checks who is asking and answers with a topic. When the order ships, the function that ships it publishes to that topic, and the event hub passes it to everyone following it."
            note="nobody polls"
          >
            <Hub />
            <div className="rt-hosts">
              <p className="note">sockets and streams open on</p>
              <ul className="sh-chips">
                {HOSTS.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <p className="rt-hosts-fine">The event hub needs a long-running server; see where it stops, below.</p>
            </div>
          </HowItWorks>
          <ScrollStory
            id="what-it-does"
            title="Follow one socket from open to close."
            lede="The shop’s order-status channel, in the order Pikku handles it: the socket opens, the page asks to follow an order, the order ships, and the news arrives."
            note="scroll, and follow the socket"
            items={STORY}
          />
          <ScrollStory
            id="properties"
            alt
            variant="list"
            title="A channel needs a name and a route. The rest is up to you."
            lede="On the channel, inside the functions it runs, on the event hub, and on the client that connects."
            note="only name and route are needed"
            items={PROPERTIES}
          />
          <section className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} more={{ to: '/docs/wiring/http/server-sent-events', label: 'Server-sent events in the docs' }} />
            </div>
          </section>
          <Close title="The page hears it. People can hear it too, by email.">
            <Link to="/core/email" className="btn-ink">Next: email</Link>
            <Link to="/docs/wiring/channels" className="btn-line">Channels in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

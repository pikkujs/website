import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { JumpBar } from '@/components/Story/JumpBar'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, JUMPS, KIND_GROUPS, STORY } from './sdks-page/content'
import { SdkFigure } from './sdks-page/Figure'

/** A slightly wonky box, as if drawn freehand. */
const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} L${x + w} ${y} L${x + w - 1} ${y + h} L${x + 1} ${y + h - 1} Z`

/* The clients drawn as slips around the function they were written from. The browser ones are tied with solid
   thread; queues are dashed and set apart, because only a server can hold one. */
const SLIPS = [
  { label: 'fetch', x: 22, y: 40, tilt: -4 },
  { label: 'RPC', x: 22, y: 150, tilt: 3 },
  { label: 'React', x: 330, y: 40, tilt: 4 },
  { label: 'WebSocket', x: 330, y: 150, tilt: -3 },
]

function SdkHeroArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="sdkT">
      <title id="sdkT">One function sheet named getOrder in the middle, tied by threads to four slips: fetch, RPC, React and WebSocket. A fifth slip, queue, hangs below on a dashed thread and is marked server only.</title>
      <ellipse className="wash" cx="240" cy="190" rx="220" ry="160" />
      {SLIPS.map((s) => {
        const left = s.x < 200
        const from = left ? s.x + 128 : s.x
        return (
          <g key={s.label}>
            <path className="ink ink-clay" d={`M${from} ${s.y + 26} C ${left ? from + 30 : from - 30} ${s.y + 30}, ${left ? 160 : 320} 170, ${left ? 182 : 298} ${left ? 172 : 174}`} />
            <g transform={`rotate(${s.tilt} ${s.x + 64} ${s.y + 26})`}>
              <path className="ink ink-fill" d={box(s.x, s.y, 128, 52)} />
              <text className="mono" x={s.x + 64} y={s.y + 32} textAnchor="middle" style={{ fontSize: 16 }}>{s.label}</text>
            </g>
          </g>
        )
      })}
      {/* the function */}
      <path className="ink ink-fill" d={box(182, 116, 116, 128)} />
      <text className="mono" x="240" y="152" textAnchor="middle" style={{ fontSize: 15 }}>getOrder</text>
      <path className="ink ink-thin" d="M200 176 C 220 175, 250 177, 280 176 M200 196 C 214 195, 240 197, 262 196 M200 216 C 222 215, 246 217, 272 216" />
      {/* the queue, on a server only */}
      <path className="ink ink-dash" d="M240 246 C 238 270, 242 284, 240 300" />
      <path className="ink ink-fill" d={box(176, 300, 128, 48)} />
      <text className="mono" x="240" y="330" textAnchor="middle" style={{ fontSize: 16 }}>queue</text>
      <text className="hand" x="378" y="334" textAnchor="middle">server only</text>
      <text className="hand" x="240" y="386" textAnchor="middle">all written by pikku all</text>
    </svg>
  )
}

export default function SdksPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Typed SDKs"
            tagline="Pikku writes the clients from your functions, so a wrong name or a missing field fails to compile instead of failing in production."
            art={<SdkHeroArt />}
            note="HTTP, RPC, React, WebSockets, workflows, agents"
          >
            <Link to="/docs/pikku-cli/configuration#client-generation" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <JumpBar label="Sections of this page" items={JUMPS} />
          <HowItWorks
            title="Follow one order from the function to the call."
            lede="The shop’s getOrder is exposed. pikku all reads what it takes and returns and writes it into a map of every exposed function, and each client looks names up in that map. Call getOrders, or pass id where it wants orderId, and the build fails."
          >
            <SdkFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="From the function to a checked call."
            lede="The order in which you meet it: expose, generate, call, and the call that will not compile."
            note="follow getOrder down"
            items={STORY}
          />
          <Timeline
            id="clients"
            alt
            grouped
            title="One client per kind of call, and what each one checks."
            lede="All of them are in .pikku/sdk/api/exposed. Most run in a browser; the queue client needs a server, and events have no client at all."
            note="typed, and where it stops"
            items={KIND_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="With the client written, put it in an app.">
            <Link to="/wires/rpc" className="btn-line">RPC in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

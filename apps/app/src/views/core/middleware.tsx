import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { JumpBar } from '@/components/Story/JumpBar'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, JUMPS, SETTING_GROUPS, STORY } from './middleware-page/content'
import { MiddlewareFigure } from './middleware-page/Figure'

/** A wobbly ring for the onion: each layer a little less round than a compass would make it. */
const ring = (rx: number, ry: number, cx = 230, cy = 204) =>
  `M${cx - rx} ${cy} C ${cx - rx} ${cy - ry * 0.56}, ${cx - rx * 0.56} ${cy - ry - 2}, ${cx} ${cy - ry} C ${cx + rx * 0.58} ${cy - ry + 2}, ${cx + rx + 2} ${cy - ry * 0.52}, ${cx + rx} ${cy + 2} C ${cx + rx - 1} ${cy + ry * 0.58}, ${cx + rx * 0.54} ${cy + ry + 1}, ${cx - 2} ${cy + ry} C ${cx - rx * 0.56} ${cy + ry - 1}, ${cx - rx - 2} ${cy + ry * 0.54}, ${cx - rx} ${cy} Z`

const LAYERS = [
  { rx: 196, ry: 156, label: 'global', y: 72 },
  { rx: 152, ry: 120, label: 'route', y: 108 },
  { rx: 108, ry: 86, label: 'wiring', y: 142 },
]

function OnionArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="mwT">
      <title id="mwT">An onion cut in half: three rings labelled global, route and wiring around a function sheet named updatePrice. An arrow enters through every ring on the way in, and another leaves through them on the way out.</title>
      <ellipse className="wash" cx="240" cy="204" rx="226" ry="176" />
      {LAYERS.map((l) => (
        <g key={l.label}>
          <path className="ink ink-fill" d={ring(l.rx, l.ry)} />
          <text className="hand" x="230" y={l.y} textAnchor="middle">{l.label}</text>
        </g>
      ))}
      {/* the function at the core */}
      <path className="ink ink-fill ink-clay" d="M178 172 L282 169 L284 238 L180 241 Z" />
      <text className="mono" x="231" y="200" textAnchor="middle" style={{ fontSize: 13 }}>updatePrice</text>
      <path className="ink ink-thin" d="M196 216 L266 214" />
      {/* in and out */}
      <path className="ink ink-clay" d="M10 176 C 70 172, 120 180, 172 190 M160 180 L174 190 L160 200" />
      <path className="ink ink-clay ink-dash" d="M290 222 C 350 232, 404 236, 470 232 M456 222 L470 232 L456 242" />
      <text className="hand" x="58" y="160" textAnchor="middle">in</text>
      <text className="hand" x="430" y="268" textAnchor="middle">and back out</text>
    </svg>
  )
}

export default function MiddlewarePage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Middleware"
            tagline="Code that runs around a function, on the way in and on the way out. Put it on one function, one route, a tag or every call, and Pikku stacks it in a fixed order."
            art={<OnionArt />}
            note="HTTP, channels, queues, cron, agents"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
            <a href="#settings" className="btn-line">Where it goes</a>
          </Hero>
          <JumpBar label="Sections of this page" items={JUMPS} />
          <HowItWorks
            title="Follow one price change through every layer."
            lede="Staff change the price of the cappuccino cups with PATCH /api/v1/items/itm_cup/price. The request passes through each layer to updatePrice, and the answer passes back out through the same layers in reverse."
          >
            <MiddlewareFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Writing one, and what it can do."
            lede="A middleware is a function that awaits next(). Everything else follows from where it awaits it, or whether it does."
            note="all around updatePrice"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="Where it goes, and the two other kinds."
            lede="The scopes, from the function outwards, then the middleware for messages a channel sends and for the turns of an agent."
            note="narrow to broad"
            items={SETTING_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="Wrap it once, where it belongs.">
            <Link to="/core/security" className="btn-line">Sign-in middleware and permissions</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

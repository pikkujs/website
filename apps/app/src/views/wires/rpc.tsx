import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, STORY } from './rpc-page/content'
import { RpcFigure } from './rpc-page/Figure'

/** A tin can lying on its side, open end facing the middle. `flip` mirrors it for the right-hand side. */
function Can({ flip }: { flip: boolean }) {
  return (
    <g transform={flip ? 'translate(480 0) scale(-1 1)' : undefined}>
      <path className="ink ink-fill" d="M58 160 L130 157 L132 250 L60 249 C 44 228, 44 182, 58 160 Z" />
      <path className="ink ink-thin ink-clay" d="M82 159 C 74 184, 74 224, 84 249 M106 158 C 98 184, 98 224, 108 250" />
      <ellipse className="ink ink-fill" cx="131" cy="204" rx="15" ry="46" />
      <path className="ink ink-thin" d="M127 196 C 129 202, 129 208, 128 213" />
    </g>
  )
}

/** Two tin cans on a string: one function calling another by name. */
function CansArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="cansT">
      <title id="cansT">Two tin cans joined by a string, like a children’s telephone. The left can is labelled sweepLowStock and the right onLowStock, and the string is labelled rpc.invoke.</title>
      <ellipse className="wash" cx="240" cy="200" rx="215" ry="140" />
      <Can flip={false} />
      <Can flip />
      <path className="ink" d="M146 204 C 200 240, 280 240, 334 204" />
      <text className="mono" x="240" y="266" textAnchor="middle" style={{ fontSize: 15 }}>rpc.invoke</text>
      <text className="mono" x="96" y="306" textAnchor="middle" style={{ fontSize: 12.5 }}>sweepLowStock</text>
      <text className="mono" x="386" y="306" textAnchor="middle" style={{ fontSize: 12.5 }}>onLowStock</text>
      <text className="hand" x="240" y="128" textAnchor="middle">“item-001 is low”</text>
      <path className="ink ink-thin" d="M30 350 C 160 344, 320 354, 450 346" />
    </svg>
  )
}

export default function RPCPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="RPC"
            tagline="Call a function by its name, from anywhere."
            art={<CansArt />}
            note="no routes to write"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>
          <HowItWorks
            title="A function can be asked for by name."
            lede="Take the shop’s cancelOrder. Marked expose: true, it answers the web app through one generated route and a typed client. Inside the app, and across deployments, other functions call it the same way: by name."
          >
            <RpcFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Here is the web app cancelling an order."
            lede="From the click in the app to the answer coming back, in the order Pikku handles it. The last steps happen to every call between functions too."
            note="follow the call down"
            items={STORY}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="A name and its input is the whole call. Here is what is around it."
            lede="Flags on the function, the calls inside one, the generated client in your app, and the config that switches it on."
            note="expose is the one to think about"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="Calling by name needs no routes of your own.">
            <Link to="/clients/sdks" className="btn-line">The typed client</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { JumpBar } from '@/components/Story/JumpBar'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, JUMPS, KIND_GROUPS, OPTION_GROUPS, STORY } from './existing-app-page/content'
import { ExistingAppFigure } from './existing-app-page/Figure'

/** An existing server drawn as a cabinet of drawers, with one new drawer, labelled pikku, slid into the bottom. */
function DrawerArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="eaT">
      <title id="eaT">A cabinet labelled your server, with drawers for its own routes, /health and /login, and a new drawer at the bottom labelled pikku being slid in, holding /items/:itemId and /orders.</title>
      <ellipse className="wash" cx="240" cy="206" rx="222" ry="156" />
      <path className="ink ink-fill" d="M92 58 L390 52 L394 344 L96 350 Z" />
      <text className="hand" x="242" y="92" textAnchor="middle">your server</text>
      {/* its own drawers */}
      <path className="ink ink-thin" d="M116 112 L370 108 L371 162 L117 165 Z M116 180 L370 176 L371 230 L117 233 Z" />
      <text className="mono" x="146" y="144">/health</text>
      <text className="mono" x="146" y="212">/login</text>
      <path className="ink" d="M326 136 L346 135 M326 204 L346 203" />
      {/* the pikku drawer, pulled out and tilted as it goes in */}
      <g transform="rotate(-3 300 290)">
        <path className="ink ink-fill" d="M150 252 L452 246 L454 318 L152 324 Z" />
        <path className="ink ink-clay" d="M150 252 L452 246 L454 318 L152 324 Z" />
        <text className="mono" x="176" y="280">pikku</text>
        <text className="mono" x="176" y="306" style={{ fontSize: 14 }}>/items/:itemId · /orders</text>
      </g>
      <path className="ink ink-clay" d="M56 290 C 80 286, 104 286, 132 288 M118 278 L134 288 L118 298" />
      <text className="hand" x="70" y="380" textAnchor="middle">slides in last</text>
    </svg>
  )
}

export default function ExistingAppPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Add to an existing app"
            tagline="Keep the server you have. Pikku answers its routes from inside Express, Fastify or any fetch handler, runs in Next.js, and is called from TanStack Start."
            art={<DrawerArt />}
            note="Express, Fastify, Bun, Next.js, TanStack Start"
          >
            <Link to="/docs/runtimes/express-middleware" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <JumpBar label="Sections of this page" items={JUMPS} />
          <HowItWorks
            title="Follow one request into a server that was already there."
            lede="The shop’s routes are registered by one generated import. Create the services, mount Pikku after your own routes, and both answer on the same port."
          >
            <ExistingAppFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="The cappuccino cups, from inside Express."
            lede="Five steps, from the package to a request that reaches getItem."
            note="follow itm_cup down"
            items={STORY}
          />
          <Timeline
            id="frameworks"
            alt
            grouped
            title="Each framework, and how Pikku fits in it."
            lede="Express, Fastify and a fetch handler serve the shop’s routes themselves. Next.js runs the functions in its own server. TanStack Start calls them over HTTP."
            note="checked by running them"
            items={KIND_GROUPS}
          />
          <Timeline
            id="options"
            grouped
            title="What the adapters let you change."
            lede="The Express middleware and the Fastify plugin take all of these; fetch takes all but logRoutes and loadSchemas."
            note="the defaults are sensible"
            items={OPTION_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="Your server stays. The functions are the same ones pikku dev runs.">
            <Link to="/deploy/standalone" className="btn-line">Or ship it standalone</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

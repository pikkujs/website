import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero, SectionHead } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { CrateArt } from './art'
import { USES, OVERVIEW_GOTCHAS } from './content'
import { OverviewFigure } from './figures'
import './addon.css'

/** A Studio screen with two small panels being slotted in from a package. Not released: kept vague on purpose. */
function WidgetsArt() {
  return (
    <svg className="ad-soon-art" viewBox="0 0 240 160" role="img" aria-labelledby="widgetsT">
      <title id="widgetsT">A screen with an empty slot, and a small panel lifted from a package, about to fit into it.</title>
      <ellipse className="wash" cx="120" cy="84" rx="116" ry="72" />
      <path className="ink ink-fill" d="M14 26 L170 22 L172 146 L16 150 Z" />
      <path className="ink" d="M14 44 L171 40" />
      <path className="ink ink-thin" d="M30 62 L90 61 L91 96 L31 97 Z M30 110 L90 109 L91 134 L31 135 Z" />
      <path className="ink ink-dash ink-clay" d="M104 62 L156 61 L157 134 L105 135 Z" />
      <g transform="rotate(-6 200 70)">
        <path className="ink ink-fill ink-clay" d="M176 40 L226 38 L227 102 L177 104 Z" />
        <path className="ink ink-thin" d="M186 58 L216 57 M186 72 L210 71 M186 86 L204 85" />
      </g>
      <path className="ink ink-thin ink-clay" d="M180 112 C 172 124, 166 128, 158 128 M164 120 L157 128 L166 134" />
    </svg>
  )
}

export default function AddonOverviewPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Addons"
            tagline="A package of Pikku functions, with the services and secrets they need, wired into your app under a name you choose."
            art={<CrateArt />}
            note="a whole package, one wiring"
          >
            <Link to="/extend/connectors" className="btn-ink">Connect a service</Link>
            <a href="#uses" className="btn-line">What they are for</a>
          </Hero>

          <HowItWorks
            title="One package, one line of wiring."
            lede="An addon ships functions, the services they use and the secrets they read. wireAddon gives it a name, and its functions join yours as name:function, typed, behind the session and scopes you set. The same contract can also run on a server of its own."
          >
            <OverviewFigure />
          </HowItWorks>

          <Timeline
            id="uses"
            title="Four things an addon is for."
            lede="Each has its own page. They are the same mechanism, used from different ends."
            note="pick the one you came for"
            items={USES}
          />

          <section id="widgets" className="sh-band sh-alt" aria-labelledby="h-widgets">
            <div className="sh-wrap ad-soon">
              <div className="ad-soon-words">
                <SectionHead
                  id="h-widgets"
                  title={<>Widgets <span className="ad-chip">Coming soon</span></>}
                  lede="Addons that bring their own widgets into Pikku Studio. It is not released yet, so there is nothing to wire today."
                />
              </div>
              <WidgetsArt />
            </div>
          </section>

          <GoodToKnow items={OVERVIEW_GOTCHAS} />
          <Close
            mascot={false}
            title="Start with the ones other people wrote. Next, connectors."
          >
            <Link to="/extend/connectors" className="btn-ink">Connectors</Link>
            <Link to="/addons" className="btn-line">Search all addons</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

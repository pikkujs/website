import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { SliceArt } from './art'
import { REUSE_STORY, REUSE_SETTINGS, REUSE_GOTCHAS } from './content'
import { ReuseFigure } from './figures'

export default function AddonReusePage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Your own addons"
            tagline="Package part of your app, with its functions, services and secrets, and wire it into this app and the next."
            art={<SliceArt />}
            note="write it once, wire it twice"
          >
            <Link to="/docs/addon/creating" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="Lift a piece out, and wire it back in."
            lede="An addon you write is an ordinary Pikku package. It says which secrets it reads and which other addons it calls, and each app that wires it decides the name, the scopes and the keys."
          >
            <ReuseFigure />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is invoicing leaving the shop."
            lede="Invoices are the same in every shop, so they move into @acme/addon-invoicing and come back as an addon."
            note="follow the invoices"
            items={REUSE_STORY}
          />

          <Timeline
            id="settings"
            alt
            grouped
            title="Naming it, and where its files go."
            lede="The rest of what the wiring decides about an addon you made."
            note="that is the whole set"
            items={REUSE_SETTINGS}
          />

          <GoodToKnow items={REUSE_GOTCHAS} />
          <Close
            mascot={false}
            title="Your package is wired in. Next, what it can and cannot reach."
          >
            <Link to="/extend/security" className="btn-ink">Addon security</Link>
            <Link to="/docs/addon/creating" className="btn-line">Making an addon, in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

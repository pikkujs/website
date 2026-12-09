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
            <a href="#how-it-works" className="btn-ink">How it works</a>
            <a href="#settings" className="btn-line">Writing and shipping</a>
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
            title="Writing it, naming it and shipping it."
            lede="What the package itself holds, what the wiring decides about it, and how it gets published."
            note="that is the whole set"
            items={REUSE_SETTINGS}
          />

          <GoodToKnow items={REUSE_GOTCHAS} />
          <Close
            mascot={false}
            title="Your package is wired in. Next, what it can and cannot reach."
          >
            <Link to="/extend/security" className="btn-ink">Addon security</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

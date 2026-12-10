import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { PlugArt } from './art'
import { CONNECT_STORY, CONNECT_SETTINGS, CONNECT_GOTCHAS } from './content'
import { AddonsFigure } from './ConnectorsFigure'

export default function AddonConnectorsPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Connectors"
            tagline="Stripe, SendGrid and two hundred more, as functions you call by name. Or one generated from any OpenAPI spec."
            art={<PlugArt />}
            note="no client to write"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>

          <HowItWorks
            title="A service becomes a set of your functions."
            lede="A connector links your app to one outside service. If someone has already built it, it is an addon you install. If not, the service’s OpenAPI spec is the connector, and Pikku generates the addon from it. Either way you get the service as typed functions, and it declares the keys it needs."
          >
            <AddonsFigure />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is Stripe joining the shop."
            lede="The online-shop template takes payments through @pikku/addon-stripe. This is how it got there, and how the shop uses it."
            note="follow it in"
            items={CONNECT_STORY}
          />

          <Timeline
            id="settings"
            alt
            grouped
            title="Its keys, and where else it shows up."
            lede="The secrets and accounts it reads, an addon made from an OpenAPI spec, and offering it to AI clients and your apps."
            note="mostly one line each"
            items={CONNECT_SETTINGS}
          />

          <GoodToKnow items={CONNECT_GOTCHAS} />
          <Close
            mascot={false}
            title="Someone else wrote that one. Next, package part of your own app."
          >
            <Link to="/addons" className="btn-ink">Search all addons</Link>
            <a href="/addons?kind=connectors" className="btn-line">Browse connectors</a>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { FarArt } from './art'
import { REMOTE_STORY, REMOTE_SETTINGS } from './content'
import { RemoteFigure } from './figures'

export default function AddonRemotePage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Remote addons"
            tagline="Call an addon that runs on its own server, with a typed contract, a token you name and a deadline."
            art={<FarArt />}
            note="same calls, another machine"
          >
            <Link to="/docs/addon/consuming" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="The contract is here. The code is there."
            lede="A remote addon is deployed on its own. Your app keeps its typed contract and sends each call over HTTPS with a bearer token, and only the functions the addon published remotely answer."
          >
            <RemoteFigure />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is the shop asking the CRM about a customer."
            lede="The CRM runs @acme/addon-crm on its own server. The shop wires it remotely and looks a customer up."
            note="follow the call"
            items={REMOTE_STORY}
          />

          <Timeline
            id="settings"
            alt
            grouped
            title="Where it is, how calls authenticate, and the limits."
            lede="Everything wireRemoteAddon takes that the steps above did not."
            note="the whole set"
            items={REMOTE_SETTINGS}
          />

          <Close
            mascot={false}
            title="The addons are wired. Next, the database behind them."
          >
            <Link to="/core/database" className="btn-ink">Database</Link>
            <Link to="/docs/addon/consuming" className="btn-line">Remote addons in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

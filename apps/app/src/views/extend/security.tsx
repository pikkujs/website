import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { GateArt } from './art'
import { SECURITY_STORY, SECURITY_SETTINGS } from './content'
import { SecurityFigure } from './figures'

export default function AddonSecurityPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Addon security"
            tagline="The wiring decides who may call an addon and which of your secrets it reads. It does not sandbox the addon’s code."
            art={<GateArt />}
            note="a wiring, not a sandbox"
          >
            <Link to="/docs/addon/consuming" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="A gate in front, and narrowed keys inside."
            lede="An addon wired with wireAddon runs in your process. Pikku checks every call into it, and narrows the secrets, credentials, files and addons it is handed. It does not narrow your variables or your other services, and it cannot stop the addon’s own code reaching past what it was handed."
          >
            <SecurityFigure />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is the reports addon, from the gate inward."
            lede="What the shop’s wiring decides about a call into @acme/addon-reports, and what it does not."
            note="read the last one too"
            items={SECURITY_STORY}
          />

          <Timeline
            id="settings"
            alt
            grouped
            title="What else the app can lend it."
            lede="When an addon needs a secret, credential or folder it did not declare, the app lends it, by name, or hands over the whole store with a reason."
            note="only the app can grant"
            items={SECURITY_SETTINGS}
          />

          <Close
            mascot={false}
            title="Code you don’t trust belongs elsewhere. Next, remote addons."
          >
            <Link to="/extend/remote" className="btn-ink">Remote addons</Link>
            <Link to="/core/secrets" className="btn-line">Secrets and variables</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

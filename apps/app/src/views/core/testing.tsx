import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { FLOW, SETTING_GROUPS, STORY } from './testing-page/content'

/** One script on a sheet, and the same lines read out to a browser window and to a terminal. */
function ScriptArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="testT">
      <title id="testT">A sheet listing when and then steps, with arrows to a browser window and to a request sent over the API, both ticked.</title>
      <ellipse className="wash" cx="240" cy="200" rx="220" ry="150" />
      {/* the script */}
      <path className="ink ink-fill" d="M26 92 L186 88 L190 306 L30 310 Z" />
      <text className="fn" x="108" y="132" textAnchor="middle">scenario</text>
      <path className="ink ink-thin" d="M50 150 L166 148" />
      <text className="mono" x="52" y="186">when …</text>
      <path className="ink ink-thin" d="M52 200 L150 198" />
      <text className="mono" x="52" y="240">then …</text>
      <path className="ink ink-thin" d="M52 254 L132 252" />
      {/* arrows out */}
      <path className="ink ink-clay" d="M196 160 C 222 140, 236 112, 266 100 M252 96 L268 99 L261 113" />
      <path className="ink ink-clay" d="M196 238 C 222 258, 236 284, 266 296 M261 283 L268 297 L252 300" />
      {/* the browser */}
      <path className="ink ink-fill" d="M276 48 L452 44 L454 164 L278 168 Z" />
      <path className="ink ink-thin" d="M277 72 L453 68" />
      <circle className="ink ink-thin" cx="292" cy="60" r="4" />
      <circle className="ink ink-thin" cx="308" cy="60" r="4" />
      <path className="ink ink-thin" d="M298 98 L386 96 M298 118 L352 117" />
      <path className="ink ink-clay" d="M400 128 L414 142 L438 108" />
      <text className="hand" x="366" y="192" textAnchor="middle">--run browser</text>
      {/* the API */}
      <path className="ink ink-fill" d="M276 250 L452 246 L454 334 L278 338 Z" />
      <text className="mono" x="296" y="288">POST /rpc</text>
      <path className="ink ink-clay" d="M400 300 L414 314 L438 280" />
      <text className="hand" x="366" y="364" textAnchor="middle">--run default</text>
      <text className="hand" x="108" y="344" textAnchor="middle">written once</text>
    </svg>
  )
}

export default function TestingPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Testing"
            tagline="Write what a person does once. Run it over the API or in a real browser."
            art={<ScriptArt />}
            note="signed in like anyone else"
          >
            <Link to="/docs/core-features/scenarios" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Features, scenarios and steps."
            lede="A scenario is a story about your app, such as a shopper filling a basket. Its steps run as signed-in virtual users against a running server, so sign-in, permissions and validation are all part of the test. A feature groups scenarios."
            note="no mocked app"
          >
            <Flow mascot={false} title="From a feature to its report" stages={FLOW} />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Here is one, from the first line to the report."
            lede="What you write, then what pikku scenario run does with it, using the shop’s own scenarios."
            note="one after another"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="Surfaces, filters and the other steps."
            lede="Which way to drive the app, what to run, where, and what to keep."
            note="pick what you need"
            items={SETTING_GROUPS}
          />
          <Close
            mascot={false}
            title="A scenario follows your script. Virtual users make up their own."
            back={{ to: '/core/safety-net', label: 'Safety net' }}
            next={{ to: '/core/virtual-users', label: 'Virtual users' }}
          >
            <Link to="/docs/core-features/scenarios" className="btn-line">Scenarios in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

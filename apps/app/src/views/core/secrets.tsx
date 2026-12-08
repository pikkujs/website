import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { FLOW, SETTING_GROUPS, STORY } from './secrets-page/content'
import './secrets-page/secrets.css'

/** A safe with a tag naming the secret, and a log slip beside it that only ever prints [secret]. */
function SafeArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="safeT">
      <title id="safeT">A small safe with a dial and a tag reading STRIPE_SECRET_KEY. Beside it a log slip prints charge created and then [secret] where the key would be.</title>
      <ellipse className="wash" cx="230" cy="210" rx="210" ry="140" />
      {/* the safe */}
      <path className="ink ink-fill" d="M60 146 L250 142 L254 336 L64 340 Z" />
      <path className="ink ink-thin" d="M80 164 L232 161 L235 318 L83 321 Z" />
      <circle className="ink ink-fill" cx="158" cy="240" r="34" />
      <circle className="ink ink-clay" cx="158" cy="240" r="8" />
      <path className="ink ink-thin" d="M158 210 L158 218 M188 240 L180 240 M158 270 L158 262 M128 240 L136 240" />
      <path className="ink ink-clay" d="M214 226 C 222 228, 222 252, 214 254" />
      <path className="ink" d="M74 340 L76 356 M238 340 L240 356" />
      {/* the tag */}
      <path className="ink ink-thin" d="M216 236 C 260 250, 280 286, 296 300" />
      <g transform="rotate(14 340 312)">
        <path className="ink ink-fill" d="M290 294 L452 296 L450 330 L292 332 L280 313 Z" />
        <circle className="ink ink-thin" cx="298" cy="313" r="4" />
        <text className="mono" x="312" y="318">STRIPE_SECRET_KEY</text>
      </g>
      {/* the log slip */}
      <g transform="rotate(-4 370 140)">
        <path className="ink ink-fill" d="M290 60 L452 58 L454 186 L292 188 Z" />
        <text className="hand" x="306" y="90">log</text>
        <text className="mono" x="306" y="122">charge created</text>
        <text className="mono" x="306" y="148">key:</text>
        <text className="mono sec-redacted" x="350" y="148">[secret]</text>
        <path className="ink ink-thin" d="M306 168 L420 166" />
      </g>
    </svg>
  )
}

export default function SecretsPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Secrets and variables"
            tagline="Declare what your app needs to be told. Keys stay wrapped, typed and out of your functions."
            art={<SafeArt />}
            note="the logs only ever say [secret]"
          >
            <Link to="/docs/core-features/secrets" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="A secret goes in one door and out as a client."
            lede="You declare a secret in code, keep its value in a secret store, and read it in the factory that builds the client using it. Functions get the client. Settings that are not secret, such as a URL or a threshold, are variables, and functions read those directly."
            note="the key stays out of it"
          >
            <Flow mascot={false} title="From a declared secret to a function" stages={FLOW} />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is the shop’s Stripe key, from the declaration to the client."
            lede="Where the key is declared, where it is kept, who may read it, and what stops it leaking."
            note="follow the key down"
            items={STORY}
          />

          <Timeline
            id="settings"
            alt
            grouped
            title="Three things you can declare."
            lede="Secrets for keys only your server holds, variables for plain settings, and credentials for values each user or the deployment connects."
            note="all of them typed"
            items={SETTING_GROUPS}
          />

          <Close
            mascot={false}
            title="An addon declares the secrets its secret store will answer for."
            back={{ to: '/core/scopes', label: 'Scopes and roles' }}
            next={{ to: '/core/addons', label: 'Addons' }}
          >
            <Link to="/docs/core-features/variables" className="btn-line">Variables in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

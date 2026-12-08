import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { FLOW, SECURITY_GROUPS, SETTING_GROUPS, STORY } from './addons-page/content'

/** A crate marked stripe being lowered into a slot in the app, its functions already wearing the namespace. */
function CrateArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="crateT">
      <title id="crateT">A crate labelled @pikku/addon-stripe is lowered on a rope into an open slot in a board marked your app. Tags on the crate read stripe:paymentIntentCreate and stripe:refundCreate.</title>
      <ellipse className="wash" cx="240" cy="210" rx="214" ry="140" />
      {/* the rope and pulley */}
      <path className="ink" d="M60 34 C 160 30, 320 36, 430 32" />
      <circle className="ink ink-fill" cx="250" cy="44" r="12" />
      <path className="ink" d="M250 56 L251 112 M262 46 C 300 60, 340 70, 372 88" />
      {/* the crate */}
      <g transform="rotate(-3 250 150)">
        <path className="ink ink-fill" d="M146 112 L356 110 L358 200 L148 202 Z" />
        <path className="ink ink-thin" d="M148 136 L356 134 M148 176 L357 174" />
        <path className="ink ink-clay" d="M154 116 L352 198 M352 114 L156 200" />
        <path className="ink ink-fill" d="M160 140 L342 138 L343 170 L161 172 Z" />
        <text className="mono" x="251" y="160" textAnchor="middle">@pikku/addon-stripe</text>
      </g>
      {/* tags hanging off it */}
      <path className="ink ink-thin" d="M150 188 C 130 198, 112 206, 100 214 M356 184 C 370 192, 384 200, 396 206" />
      <text className="hand" x="88" y="236" textAnchor="middle">stripe:paymentIntentCreate</text>
      <text className="hand" x="398" y="228" textAnchor="middle">stripe:refundCreate</text>
      {/* the app with a slot */}
      <path className="ink ink-fill" d="M30 260 L450 256 L452 360 L32 364 Z" />
      <path className="ink ink-dash ink-clay" d="M176 258 L180 300 L322 298 L324 257" />
      <path className="ink ink-thin" d="M60 290 L140 289 M60 316 L150 315 M60 342 L120 341 M350 290 L420 289 M350 316 L430 315" />
      <text className="hand" x="250" y="340" textAnchor="middle">your app</text>
      <path className="ink ink-thin ink-clay" d="M250 210 L251 246 M243 238 L251 248 L258 238" />
    </svg>
  )
}

export default function AddonsPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Addons"
            tagline="Someone else’s functions, wired into your app under a name you choose, and allowed only what you allow."
            art={<CrateArt />}
            note="a whole integration, one wiring"
          >
            <Link to="/docs/addon/consuming" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="An addon is a package of functions."
            lede="It ships functions, the services they need and the secrets they read. Wire it under a name and its functions join yours as name:function, typed, behind the scopes you set. Their secret store answers only for what they declared; your variables are not limited this way."
            note="no client to write"
          >
            <Flow mascot={false} title="From adding an addon to calling it" stages={FLOW} />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is Stripe joining the shop."
            lede="The online-shop template takes payments through @pikku/addon-stripe. This is how it gets there, and how the shop uses it."
            note="follow it in"
            items={STORY}
          />

          <Timeline
            id="security"
            alt
            grouped
            title="Who may call it, and what it may read."
            lede="The addon’s code is someone else’s, so the wiring decides who gets to it, and which of your secrets and settings it sees."
            note="you hold the keys"
            items={SECURITY_GROUPS}
          />

          <Timeline
            id="settings"
            grouped
            title="Everything else the wiring decides."
            lede="How an addon is named, where it runs, and what you need to make one of your own."
            note="mostly one line each"
            items={SETTING_GROUPS}
          />

          <Close
            mascot={false}
            title="Over two hundred are ready to wire. Next, give your functions an address."
            back={{ to: '/core/secrets', label: 'Secrets and variables' }}
            next={{ to: '/wires/http', label: 'HTTP' }}
          >
            <Link to="/addons" className="btn-ink">Browse the addons</Link>
            <Link to="/docs/addon/creating" className="btn-line">Make your own</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

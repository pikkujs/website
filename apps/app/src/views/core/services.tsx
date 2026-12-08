import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { FLOW, SETTING_GROUPS, STORY } from './services-page/content'
import './services-page/services.css'

/** A pegboard of tools you hung yourself; the two cancelOrder asked for have been taken down for it. */
function PegboardArt() {
  const holes: [number, number][] = []
  for (let x = 60; x <= 420; x += 40) for (let y = 70; y <= 230; y += 40) holes.push([x, y])
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="pegT">
      <title id="pegT">A pegboard with an envelope labelled emailService still hanging on it, and dashed outlines where kysely and queueService used to hang. Below, a card reads cancelOrder with kysely and queueService.</title>
      <ellipse className="wash" cx="240" cy="160" rx="220" ry="130" />
      <path className="ink ink-fill" d="M36 46 L446 42 L442 254 L40 258 Z" />
      {holes.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" className="svc-peg" />)}
      {/* kysely: a database drum */}
      <path className="ink" d="M108 70 L109 86 L107 88" />
      <ellipse className="ink ink-thin ink-dash" cx="108" cy="100" rx="34" ry="11" />
      <path className="ink ink-thin ink-dash" d="M74 100 L75 168 C 76 182, 140 182, 142 168 L142 100" />
      
      <text className="hand" x="108" y="210" textAnchor="middle">kysely</text>
      {/* emailService: an envelope */}
      <path className="ink" d="M238 70 L239 92 L237 94" />
      <path className="ink ink-fill" d="M188 96 L288 94 L290 156 L190 158 Z" />
      <path className="ink ink-clay" d="M189 97 L239 130 L289 95" />
      <text className="hand" x="240" y="196" textAnchor="middle">emailService</text>
      {/* queueService: taken down, its outline left */}
      <path className="ink" d="M368 70 L369 90 L367 92" />
      <path className="ink ink-thin ink-dash" d="M326 96 L410 94 L412 166 L328 168 Z" />
      <text className="hand" x="370" y="210" textAnchor="middle">queueService</text>
      {/* what cancelOrder took */}
      <path className="ink" d="M40 372 C 160 368, 320 376, 452 370" />
      <path className="ink ink-fill" d="M128 292 L350 288 L352 354 L130 358 Z" />
      <text className="fn svc-fn" x="240" y="324" textAnchor="middle">cancelOrder</text>
      <text className="mono" x="240" y="344" textAnchor="middle">{'{ kysely, queueService }'}</text>
      <path className="ink ink-thin ink-clay" d="M108 220 C 112 250, 140 266, 172 282 M160 282 L173 283 L168 271 M370 220 C 366 250, 340 266, 308 282 M320 282 L307 283 L312 271" />
    </svg>
  )
}

export default function ServicesPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Services"
            tagline="Your database, your mailer, your own clients. You build them; each function names the ones it uses."
            art={<PegboardArt />}
            note="no container, no decorators"
          >
            <Link to="/docs/core-features/services" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="You build them, functions ask for them."
            lede="A service is anything your code uses: a database client, a logger, an email sender, a class of your own. Two factories you write build them, and each function takes the ones it names, nothing more."
            note="just plain TypeScript"
          >
            <Flow mascot={false} title="From the factories to the function and back" stages={FLOW} />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is how cancelOrder gets its database."
            lede="cancelOrder needs kysely and queueService. This is where they come from, how they reach the function, and what happens afterwards."
            note="one step after another"
            items={STORY}
          />

          <Timeline
            id="settings"
            alt
            grouped
            title="Two factories, two types, one map."
            lede="What you write, what you declare, what Pikku generates from it, and the two settings that change the rules."
            note="that is the whole API"
            items={SETTING_GROUPS}
          />

          <Close
            mascot={false}
            title="Pikku already knows some services by name. Here they are."
            back={{ to: '/core/apps', label: 'Apps' }}
            next={{ to: '/core/built-in-services', label: 'Built-in services' }}
          >
            <Link to="/docs/core-features/services" className="btn-line">Services in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

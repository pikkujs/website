import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { FLOW, SETTING_GROUPS, STORY } from './better-auth-page/content'

/** A person hands over a card at a window and gets a stamped pass back. */
function PassArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="passT">
      <title id="passT">A sign-in window with an email and a password field. Beside it, the pass it hands out, stamped with a user id.</title>
      <ellipse className="wash" cx="240" cy="205" rx="206" ry="142" />
      {/* the window */}
      <path className="ink ink-fill" d="M48 74 L248 70 L252 322 L52 326 Z" />
      <path className="ink ink-thin" d="M50 112 L249 109" />
      <text className="hand" x="66" y="100">sign in</text>
      <path className="ink ink-thin" d="M72 146 L228 143 L229 180 L73 183 Z M72 204 L228 201 L229 238 L73 241 Z" />
      <text className="mono" x="86" y="168">ada@shop.dev</text>
      <text className="mono" x="86" y="228">••••••••</text>
      <path className="ink ink-clay" d="M96 268 L204 265 L206 298 L98 301 Z" />
      <text className="hand" x="151" y="291" textAnchor="middle">let me in</text>
      {/* the hand-over */}
      <path className="ink ink-dash ink-clay" d="M262 220 C 282 214, 292 212, 306 212 M296 202 L310 212 L297 222" />
      {/* the pass */}
      <g transform="rotate(5 378 208)">
        <path className="ink ink-fill" d="M318 140 L440 138 L442 280 L320 282 Z" />
        <circle className="ink ink-thin" cx="380" cy="158" r="7" />
        <text className="hand" x="334" y="198">session</text>
        <text className="mono" x="334" y="228">userId</text>
        <path className="ink ink-thin" d="M334 242 L424 240" />
        <circle className="ink ink-clay" cx="406" cy="256" r="16" />
        <path className="ink ink-clay" d="M398 256 L404 262 L415 249" />
      </g>
    </svg>
  )
}

export default function BetterAuthPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Better Auth"
            tagline="Set sign-in up once, and every function knows who is calling."
            art={<PassArt />}
            note="do this before permissions"
          >
            <Link to="/docs/middleware/better-auth" className="btn-ink">Read the docs</Link>
            <a href="#what-it-does" className="btn-line">Set it up</a>
          </Hero>

          <HowItWorks
            title="One export, and the wiring is written for you."
            lede="Better Auth handles passwords, social sign-in and sessions. You describe your instance once; Pikku mounts its routes and turns a signed-in request into the session your functions and permissions read."
            note="your users, your database"
          >
            <Flow mascot={false} title="From the auth config to a function that knows the caller" stages={FLOW} />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is how the shop sets it up."
            lede="From the install to the first function that reads a session."
            note="in this order"
            items={STORY}
          />

          <Timeline
            id="settings"
            alt
            grouped
            title="Change how people get in."
            lede="How the session is read, who else may sign in, and what to do if you would rather not use Better Auth."
            note="all optional"
            items={SETTING_GROUPS}
          />

          <Close
            mascot={false}
            title="Now you know who is calling. Next, what may they do?"
            back={{ to: '/core/function', label: 'Functions' }}
            next={{ to: '/core/security', label: 'Permissions' }}
          >
            <Link to="/docs/core-features/user-sessions" className="btn-line">Sessions in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

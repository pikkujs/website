import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { FLOW, SETTING_GROUPS, STORY } from './virtual-users-page/content'

/** A person wandering a map of endpoints, not in a straight line, and flagging one of them. */
function WanderArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="vuT">
      <title id="vuT">A figure labelled Susan takes a winding path between boxes named listItems, getBasket and createOrder, and plants a flag marked 500 on the last.</title>
      <ellipse className="wash" cx="250" cy="200" rx="220" ry="150" />
      {/* the person */}
      <circle className="ink ink-fill" cx="62" cy="248" r="22" />
      <path className="ink" d="M62 270 L62 322 M62 286 L36 304 M62 286 L90 300 M62 322 L42 356 M62 322 L84 354" />
      <text className="hand" x="62" y="216" textAnchor="middle">Susan</text>
      {/* the path */}
      <path className="ink ink-clay ink-dash" d="M98 282 C 160 300, 120 140, 196 118 C 262 100, 214 262, 296 268 C 366 274, 316 150, 370 118" />
      {/* endpoints */}
      <path className="ink ink-fill" d="M140 66 L270 63 L272 108 L142 111 Z" />
      <text className="mono" x="206" y="92" textAnchor="middle">listItems</text>
      <path className="ink ink-fill" d="M236 282 L366 279 L368 324 L238 327 Z" />
      <text className="mono" x="302" y="308" textAnchor="middle">getBasket</text>
      <path className="ink ink-fill" d="M316 118 L450 115 L452 160 L318 163 Z" />
      <text className="mono" x="384" y="144" textAnchor="middle">createOrder</text>
      {/* the flag */}
      <path className="ink" d="M423 116 L426 52" />
      <path className="ink ink-clay ink-fill" d="M426 54 L466 62 L424 80 Z" />
      <text className="hand" x="394" y="50" textAnchor="middle">500</text>
      <text className="hand" x="240" y="370" textAnchor="middle">no script</text>
    </svg>
  )
}

export default function VirtualUsersPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Virtual users"
            tagline="Give a made-up person a goal. They use your app and tell you what broke."
            art={<WanderArt />}
            note="an LLM decides what’s next"
          >
            <Link to="/docs/core-features/virtual-users" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Nobody writes the steps."
            lede="A virtual user signs in to a running app and works your API in character, choosing what to do as it goes. Nothing asserts an expected result. It is for finding what no test thought to ask."
            note="not a test runner"
          >
            <Flow mascot={false} title="From a declared person to findings" stages={FLOW} />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Here is Susan, from her declaration to the report."
            lede="What you declare once, then what one pikku virtual-user run does."
            note="follow Susan"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="The person, the run, and your own app."
            lede="Who they are, how one run is narrowed, and how your app starts and schedules runs itself."
            note="that is the whole set"
            items={SETTING_GROUPS}
          />
          <Close
            mascot={false}
            title="Tested and explored. Next, change a contract without breaking callers."
            back={{ to: '/core/testing', label: 'Testing' }}
            next={{ to: '/core/versioning', label: 'Versioning' }}
          >
            <Link to="/docs/core-features/virtual-users" className="btn-line">Virtual users in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

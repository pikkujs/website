import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { JumpBar } from '@/components/Story/JumpBar'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, JUMPS, SETTING_GROUPS, STORY } from './feature-flags-page/content'
import { FlagsFigure } from './feature-flags-page/Figure'

/** A switch plate for the calendar: the toggle, a dial turned to ten percent, and a pinned note for one account. */
function SwitchArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="ffT">
      <title id="ffT">A switch plate labelled calendar with its toggle slid to on, a dial beside it turned to ten percent, and a note pinned to the plate that reads org_wholesale: on.</title>
      <ellipse className="wash" cx="240" cy="204" rx="224" ry="164" />
      {/* the plate */}
      <path className="ink ink-fill" d="M62 70 L398 64 L402 300 L64 306 Z" />
      <circle className="ink ink-thin" cx="80" cy="86" r="4" />
      <circle className="ink ink-thin" cx="382" cy="82" r="4" />
      <circle className="ink ink-thin" cx="84" cy="288" r="4" />
      <circle className="ink ink-thin" cx="384" cy="284" r="4" />
      <text className="mono" x="232" y="108" textAnchor="middle" style={{ fontSize: 15 }}>calendar</text>
      {/* the toggle, on */}
      <path className="ink ink-fill ink-clay" d="M126 168 C 104 168, 100 220, 126 222 L 186 220 C 212 220, 212 166, 186 167 Z" />
      <circle className="ink ink-fill" cx="186" cy="194" r="21" />
      <text className="hand" x="130" y="202" textAnchor="middle">on</text>
      {/* the dial at ten percent */}
      <circle className="ink ink-fill" cx="300" cy="196" r="58" />
      <path className="ink ink-thin" d="M300 146 L300 156 M350 196 L340 196 M300 246 L300 236 M250 196 L260 196" />
      <path className="ink ink-clay" d="M300 196 L330 156" />
      <text className="hand" x="300" y="284" textAnchor="middle">10%</text>
      {/* the pinned note */}
      <g transform="rotate(7 392 330)">
        <path className="ink ink-fill" d="M314 306 L462 300 L466 360 L318 366 Z" />
        <circle className="ink ink-clay ink-fill" cx="390" cy="310" r="6" />
        <text className="mono" x="390" y="342" textAnchor="middle" style={{ fontSize: 13 }}>org_wholesale: on</text>
      </g>
      <text className="hand" x="150" y="350" textAnchor="middle">flip it without a deploy</text>
    </svg>
  )
}

export default function FeatureFlagsPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Feature flags"
            tagline="Ship a feature switched off, turn it on for some accounts, then everyone, and switch it off again without a deploy. A function behind a flag is refused while the flag is off."
            art={<SwitchArt />}
            note="rollouts, overrides, kill switches"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
            <a href="#settings" className="btn-line">Settings</a>
          </Hero>
          <JumpBar label="Sections of this page" items={JUMPS} />
          <HowItWorks
            title="Follow the delivery calendar to three shoppers."
            lede="The shop’s calendar flag is on for ten percent of organizations and pinned on for the wholesale account. Three callers ask for delivery slots, and each gets a different answer from the same function."
          >
            <FlagsFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="The calendar, from dark to everyone."
            lede="Declare it, put it on a function, ship it off, roll it out, and remove it when it is done."
            note="follow the calendar flag"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="The declaration, the checks, the store and the app."
            lede="What a flag takes, how to check one in your own code, where the switch is kept, and how the app reads it."
            note="all of it optional"
            items={SETTING_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="A switch for each feature, and scopes for who may use it.">
            <Link to="/core/scopes" className="btn-line">Scopes and roles</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

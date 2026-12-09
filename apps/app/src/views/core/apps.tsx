import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, STORY } from './apps-page/content'
import { Journey } from './apps-page/Journey'

/** A slightly wonky box, as if drawn freehand. */
const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} L${x + w} ${y} L${x + w - 1} ${y + h} L${x + 1} ${y + h - 1} Z`

/** A browser, a laptop and a phone, each tied by a thread to one binary. */
function AppsHeroArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="appsT">
      <title id="appsT">A browser window, a laptop and a phone, each joined by a dashed thread to one binary below.</title>
      <ellipse className="wash" cx="240" cy="300" rx="200" ry="84" />
      {/* browser */}
      <path className="ink ink-fill" d={box(18, 34, 168, 108)} />
      <path className="ink" d="M18 54 L186 53 M32 44 L33 45 M44 44 L45 45 M56 44 L57 45" />
      <path className="ink ink-thin" d="M34 76 C 70 75, 110 77, 150 76 M34 94 C 80 93, 120 95, 168 94 M34 112 C 60 111, 90 113, 120 112" />
      <text className="hand" x="102" y="170" textAnchor="middle">web</text>
      {/* laptop */}
      <path className="ink ink-fill" d={box(286, 40, 158, 98)} />
      <path className="ink ink-fill" d="M266 140 L464 139 L450 160 L280 161 Z" />
      <path className="ink ink-thin" d="M302 62 L360 63 M302 80 L410 79 M302 98 L380 99" />
      <text className="hand" x="365" y="190" textAnchor="middle">desktop</text>
      {/* phone */}
      <path className="ink ink-fill" d="M212 96 L262 95 L263 186 L213 187 Z" />
      <path className="ink" d="M230 176 L244 177 M226 104 L248 103" />
      <text className="hand" x="237" y="214" textAnchor="middle">mobile</text>
      {/* threads down to the binary */}
      <path className="ink ink-clay ink-dash" d="M102 180 C 104 230, 160 250, 186 278 M365 198 C 362 240, 320 252, 300 278 M237 222 C 238 240, 240 256, 240 278" />
      {/* the binary */}
      <path className="ink ink-fill ink-clay" d={box(126, 280, 230, 76)} />
      <text className="mono" x="241" y="312" textAnchor="middle">your-app</text>
      <text className="hand" x="241" y="342" textAnchor="middle" style={{ fontSize: 19 }}>API + app in one file</text>
    </svg>
  )
}

export default function AppsPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Apps"
            tagline="A React app on the typed client, shipped to the browser, the desktop and phones, or inside one binary with the server."
            art={<AppsHeroArt />}
            note="web, desktop and mobile, one repo"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
            <a href="#properties" className="btn-line">Settings</a>
          </Hero>
          <HowItWorks
            title="It starts with a function your app can call."
            lede={<>Take the shop’s cancelOrder. It is exposed, so pikku all puts it in the <Link to="/clients/sdks">typed SDK</Link>, and the order page’s Cancel button calls it by name. No URL typed by hand. The built app can then go to a browser, into a native shell or inside one binary.</>}
          >
            <Journey />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Then the same app goes everywhere."
            lede="From that one function to a Cancel button, then to a desktop or a phone. The last two steps are a choice: everything in one file, or the API in the cloud."
            note="one step after another"
            items={STORY}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="With a few commands and one config file."
            lede="What you run and what you set to get there, grouped by where it lives."
            note="mostly in pikku.config.json"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close
            mascot={false}
            title="The same backend answers a terminal too."
          >
            <Link to="/clients/sdks" className="btn-line">The React docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { SETTING_GROUPS, STORY } from './versioning-page/content'
import './versioning-page/versioning.css'

/** Two index cards for getItem, v1 stamped and kept, v2 on top with its new fields. */
function CardsArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="verT">
      <title id="verT">Two index cards. The one behind is getItem version 1, listing itemId, name and priceCents, with a wax seal stamped on it. The one in front is version 2, with the same fields plus stock, imageUrl and more.</title>
      <ellipse className="wash" cx="230" cy="200" rx="210" ry="140" />
      {/* v1, behind, sealed */}
      <g transform="rotate(-7 150 190)">
        <path className="ink ink-fill" d="M40 92 L250 88 L254 292 L44 296 Z" />
        <text className="hand" x="64" y="128">getItem@v1</text>
        <path className="ink ink-thin" d="M62 142 L232 139" />
        <text className="mono" x="66" y="172">itemId</text>
        <text className="mono" x="66" y="198">name</text>
        <text className="mono" x="66" y="224">priceCents</text>
        <circle className="ink ink-fill ink-clay" cx="160" cy="258" r="24" />
        <path className="ink ink-clay" d="M151 250 L149 268 M165 248 L163 266 M143 256 L171 255 M142 262 L170 261" />
      </g>
      {/* v2, in front */}
      <g transform="rotate(4 320 220)">
        <path className="ink ink-fill" d="M214 120 L436 124 L432 352 L210 348 Z" />
        <text className="hand" x="238" y="158">getItem@v2</text>
        <path className="ink ink-thin" d="M236 172 L414 175" />
        <text className="mono" x="240" y="202">itemId</text>
        <text className="mono" x="240" y="228">name</text>
        <text className="mono" x="240" y="254">priceCents</text>
        <text className="mono vr-new" x="240" y="284">+ stock</text>
        <text className="mono vr-new" x="240" y="310">+ imageUrl</text>
        <text className="mono vr-new" x="240" y="336">+ …</text>
      </g>
      <text className="hand" x="114" y="340" textAnchor="middle">still answering</text>
      <path className="ink ink-thin" d="M114 318 C 112 306, 118 300, 124 292 M118 300 L125 291 L127 302" />
      <text className="hand hand-pig" x="372" y="96" textAnchor="middle">latest</text>
    </svg>
  )
}

const CALLERS = [
  { who: 'Your web app, rebuilt today', call: 'getItem', to: 'v2' },
  { who: 'A phone app built last month', call: 'getItem@v1', to: 'v1' },
  { who: 'A graph workflow started on Tuesday', call: 'getItem@v1', to: 'v1', note: 'pinned when it started' },
]

/** Threads from each caller to the version it gets; heights match the fixed card heights in versioning.css. */
function Threads() {
  const callerY = [44, 150, 256]
  const versionY = { v2: 60, v1: 210 }
  return (
    <svg className="vr-wires" viewBox="0 0 120 300" aria-hidden="true">
      {CALLERS.map((c, i) => {
        const a = callerY[i]
        const b = versionY[c.to as 'v1' | 'v2']
        return <path key={c.who} d={`M0 ${a} C 60 ${a}, 60 ${b}, 120 ${b}`} />
      })}
    </svg>
  )
}

function WhoGetsWhat() {
  return (
    <>
      <figure className="vr-fig" aria-label="Three callers of getItem and the version each one gets">
        <div className="vr-col">
          <p className="note vr-col-note">who is calling</p>
          {CALLERS.map((c) => (
            <div key={c.who} className="vr-caller">
              <strong>{c.who}</strong>
              <span>asks for <code>{c.call}</code>{c.note ? `, ${c.note}` : ''}</span>
            </div>
          ))}
        </div>
        <Threads />
        <div className="vr-col vr-col-versions">
          <p className="note vr-col-note">what answers</p>
          <div className="vr-version is-latest">
            <div className="vr-version-head"><code>getItem@v2</code><span className="note">the plain name</span></div>
            <ul className="vr-fields">
              <li>itemId</li><li>name</li><li>priceCents</li><li className="is-new">stock</li><li className="is-new">imageUrl</li><li className="is-new">…</li>
            </ul>
            <span className="vr-hash">input and output hashed, recorded as version 2</span>
          </div>
          <div className="vr-version">
            <div className="vr-version-head"><code>getItem@v1</code><span className="note">kept</span></div>
            <ul className="vr-fields">
              <li>itemId</li><li>name</li><li>priceCents</li>
            </ul>
            <span className="vr-hash">recorded as version 1, and never changes</span>
          </div>
        </div>
      </figure>
      <p className="vr-ledger">
        <span>Both contracts live in</span><code>versions.pikku.json</code><span>committed beside your code.</span>
      </p>
    </>
  )
}

export default function VersioningPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Versioning"
            tagline="Change what a function takes or returns, and the callers who relied on the old shape keep getting it."
            art={<CardsArt />}
            note="the old one keeps answering"
          >
            <Link to="/docs/core-features/versioning" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="One name, more than one contract."
            lede="Every version of a function is recorded by the shape of its input and output. The plain name follows the newest, and anyone who asked for an older one by name, or started on it, keeps getting it."
            note="nobody gets a surprise"
          >
            <WhoGetsWhat />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is getItem growing a second version."
            lede="The shop’s getItem gains new fields. This is what Pikku records, what it refuses, and who gets which version afterwards."
            note="one change, start to finish"
            items={STORY}
          />

          <Timeline
            id="settings"
            alt
            grouped
            title="Three commands, and what you write on the function."
            lede="The commands that record and check contracts, and the settings that say which version is which."
            note="put the check in CI"
            items={SETTING_GROUPS}
          />

          <Close
            mascot={false}
            title="Contracts hold. Next, ship only what each deploy needs."
            back={{ to: '/core/virtual-users', label: 'Virtual users' }}
            next={{ to: '/core/treeshaking', label: 'Tree-shaking' }}
          >
            <Link to="/docs/core-features/versioning" className="btn-line">Versioning in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

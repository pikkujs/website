import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { SETTING_GROUPS, STORY } from './treeshaking-page/content'
import './treeshaking-page/treeshaking.css'

/** A tree being shaken, its fruit labelled with the shop's functions, each falling into the crate for the services it needs. */
function ShakeArt() {
  const fruit = [
    { x: 104, y: 150, label: 'listItems', crate: 85 },
    { x: 262, y: 92, label: 'chargeCard', crate: 211 },
    { x: 330, y: 150, label: 'cancelOrder', crate: 369 },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="shakeT">
      <title id="shakeT">A tree being shaken. Its fruit is labelled listItems, chargeCard and cancelOrder, and each piece falls into its own crate below: svc-kysely, svc-base and svc-kysely-queue-service.</title>
      {/* the canopy */}
      <path className="wash" d="M60 170 C 30 130, 60 80, 110 84 C 120 40, 190 22, 230 44 C 270 18, 350 30, 360 80 C 420 84, 440 150, 396 182 C 380 220, 300 226, 260 206 C 220 226, 150 226, 120 204 C 90 210, 60 198, 60 170 Z" />
      <path className="ink ink-thin" d="M60 170 C 30 130, 60 80, 110 84 C 120 40, 190 22, 230 44 C 270 18, 350 30, 360 80 C 420 84, 440 150, 396 182 C 380 220, 300 226, 260 206 C 220 226, 150 226, 120 204 C 90 210, 60 198, 60 170 Z" />
      {/* trunk and branches */}
      <path className="ink" d="M204 330 C 202 290, 210 250, 206 200 M206 236 C 180 214, 150 190, 112 162 M207 222 C 236 200, 280 180, 322 160 M206 200 C 206 160, 230 124, 252 104" />
      {/* shake marks */}
      <path className="ink ink-thin ink-clay" d="M182 268 C 174 262, 174 252, 180 246 M230 268 C 238 262, 238 252, 232 246 M170 280 C 160 272, 160 256, 168 248 M242 280 C 252 272, 252 256, 244 248" />
      {fruit.map((f) => (
        <g key={f.label}>
          <circle className="ink ink-clay ts-fruit" cx={f.x} cy={f.y} r="14" />
          <text className="hand" x={f.x} y={f.y - 22} textAnchor="middle">{f.label}</text>
          <path className="ink ink-thin ink-dash" d={`M${f.x} ${f.y + 18} C ${f.x} ${f.y + 70}, ${f.crate} ${Math.round(f.y + 90)}, ${f.crate + 1} 286`} />
          <circle className="ink ink-clay ts-fruit" cx={f.crate} cy="300" r="10" />
        </g>
      ))}
      {/* crates */}
      <path className="ink ink-fill" d="M22 306 L150 304 L146 360 L26 362 Z" />
      <path className="ink ink-fill" d="M160 306 L262 304 L258 360 L164 362 Z" />
      <path className="ink ink-fill" d="M272 306 L468 304 L464 360 L276 362 Z" />
      <text className="mono ts-crate" x="86" y="340" textAnchor="middle">svc-kysely</text>
      <text className="mono ts-crate" x="211" y="340" textAnchor="middle">svc-base</text>
      <text className="mono ts-crate" x="370" y="340" textAnchor="middle">svc-kysely-queue-service</text>
      <path className="ink" d="M10 366 C 160 362, 320 370, 470 364" />
    </svg>
  )
}

type Strategy = 'services' | 'function' | 'single'

/** Four of the shop's functions and the services their bodies destructure (logger is in every unit). */
const FUNCS = [
  { name: 'listItems', services: ['kysely'] },
  { name: 'getProfile', services: ['kysely'] },
  { name: 'cancelOrder', services: ['kysely', 'queueService'] },
  { name: 'chargeCard', services: ['logger'] },
]
const BASE = new Set(['config', 'logger', 'variables', 'schema', 'secrets'])
const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

/** The same naming the deploy analyzer uses (packages/cli/src/deploy/analyzer/grouping.ts). */
function unitsFor(strategy: Strategy) {
  const units = new Map<string, { fns: string[]; builds: string[] }>()
  for (const f of FUNCS) {
    const key = f.services.filter((s) => !BASE.has(s)).sort()
    const name = strategy === 'single' ? 'app' : strategy === 'function' ? kebab(f.name) : key.length ? `svc-${key.map(kebab).join('-')}` : 'svc-base'
    const u = units.get(name) ?? { fns: [], builds: [] }
    u.fns.push(f.name)
    for (const s of key) if (!u.builds.includes(s)) u.builds.push(s)
    units.set(name, u)
  }
  return [...units.entries()]
}

const STRATEGIES: { id: Strategy; label: string; hint: string }[] = [
  { id: 'services', label: 'services', hint: 'the default' },
  { id: 'function', label: 'function', hint: 'one each' },
  { id: 'single', label: 'single', hint: 'all in one' },
]

function Units() {
  const [strategy, setStrategy] = React.useState<Strategy>('services')
  const units = unitsFor(strategy)
  return (
    <figure className="ts-fig" aria-label="Four of the shop's functions cut into deployment units">
      <div className="ts-pick" role="group" aria-label="grouping.strategy">
        <span className="ts-pick-label">grouping.strategy</span>
        {STRATEGIES.map((s) => (
          <button key={s.id} type="button" aria-pressed={strategy === s.id} onClick={() => setStrategy(s.id)}>
            <code>{s.label}</code>
            <span>{s.hint}</span>
          </button>
        ))}
      </div>
      <div className="ts-row">
        <div className="ts-funcs">
          <p className="note">the shop’s functions</p>
          <ul>
            {FUNCS.map((f) => (
              <li key={f.name}>
                <code>{f.name}</code>
                <span>{f.services.join(', ')}</span>
              </li>
            ))}
          </ul>
        </div>
        <span className="ts-arrow" aria-hidden="true"><span className="note">deploy</span></span>
        <ul className="ts-units" aria-live="polite">
          {units.map(([name, u]) => (
            <li key={`${strategy}-${name}`} className="ts-unit">
              <code className="ts-unit-name">{name}</code>
              <span className="ts-unit-fns">{u.fns.join(' · ')}</span>
              <span className="ts-unit-builds">builds {u.builds.length ? u.builds.join(', ') : 'nothing extra'}</span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="note">config, logger, variables, schema and secrets go in every unit</figcaption>
    </figure>
  )
}

export default function TreeShakingPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Tree-shaking"
            tagline="One codebase. Each deploy carries only the functions it serves, and builds only the services they use."
            art={<ShakeArt />}
            note="shake it, and sort what falls"
          >
            <Link to="/docs/deploy" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="Pikku knows what every function needs."
            lede="It reads the services each function names, so a deploy can be cut along those lines. Functions that build the same services share a worker or a Lambda; ask, and each gets its own, or they all share one."
            note="try the three shapes"
          >
            <Units />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is the shop going out as targeted deploys."
            lede="From reading the code to the units you ship, in order."
            note="follow the build"
            items={STORY}
          />

          <Timeline
            id="settings"
            alt
            grouped
            title="Mostly it is pikku.config.json."
            lede="Which functions a backend carries, where each one runs, how finely they are cut, and the commands that build and ship them."
            note="one line each"
            items={SETTING_GROUPS}
          />

          <Close
            mascot={false}
            title="Each unit builds only its services. Here is how you write them."
            back={{ to: '/core/versioning', label: 'Versioning' }}
            next={{ to: '/core/services', label: 'Services' }}
          >
            <Link to="/docs/deploy" className="btn-line">Deploying in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

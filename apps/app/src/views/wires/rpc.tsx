import React from 'react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { Limits } from '@/components/Story/Limits'
import { LIMITS, PROPERTIES, STORY } from './rpc-page/content'
import './rpc-page/rpc.css'

/** A tin can lying on its side, open end facing the middle. `flip` mirrors it for the right-hand side. */
function Can({ flip }: { flip: boolean }) {
  return (
    <g transform={flip ? 'translate(480 0) scale(-1 1)' : undefined}>
      <path className="ink ink-fill" d="M58 160 L130 157 L132 250 L60 249 C 44 228, 44 182, 58 160 Z" />
      <path className="ink ink-thin ink-clay" d="M82 159 C 74 184, 74 224, 84 249 M106 158 C 98 184, 98 224, 108 250" />
      <ellipse className="ink ink-fill" cx="131" cy="204" rx="15" ry="46" />
      <path className="ink ink-thin" d="M127 196 C 129 202, 129 208, 128 213" />
    </g>
  )
}

/** Two tin cans on a string: one function calling another by name, with the chameleon listening in. */
function CansArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="cansT">
      <title id="cansT">Two tin cans joined by a string, like a children’s telephone. The left can is labelled sweepLowStock and the right onLowStock, and the string is labelled rpc.invoke. The Pikku chameleon sits on the string.</title>
      <ellipse className="wash" cx="240" cy="200" rx="215" ry="140" />
      <Can flip={false} />
      <Can flip />
      <path className="ink" d="M146 204 C 200 240, 280 240, 334 204" />
      <text className="mono" x="240" y="266" textAnchor="middle" style={{ fontSize: 15 }}>rpc.invoke</text>
      <text className="mono" x="96" y="306" textAnchor="middle" style={{ fontSize: 12.5 }}>sweepLowStock</text>
      <text className="mono" x="386" y="306" textAnchor="middle" style={{ fontSize: 12.5 }}>onLowStock</text>
      <text className="hand" x="240" y="128" textAnchor="middle">“item-001 is low”</text>
      <Pk x={198} y={152} width={84} height={84} color="var(--color-clay)" />
      <path className="ink ink-thin" d="M30 350 C 160 344, 320 354, 450 346" />
    </svg>
  )
}

type Lane = { name: string; note: string; steps: { label: string; mono?: boolean; main?: boolean }[]; via: string[] }
const LANES: Lane[] = [
  {
    name: 'Inside one app',
    note: 'same process, same session, same trace',
    steps: [{ label: 'sweepLowStock', mono: true }, { label: 'onLowStock', mono: true, main: true }],
    via: ['rpc.invoke'],
  },
  {
    name: 'Across deployments',
    note: 'the deployment service knows who hosts what',
    steps: [{ label: 'a function', mono: false }, { label: 'deployment service' }, { label: 'the unit that has it', main: true }],
    via: ['rpc.mesh', 'forwarded'],
  },
  {
    name: 'From your app',
    note: 'only functions marked expose: true answer',
    steps: [{ label: 'web app' }, { label: 'POST /rpc/cancelOrder', mono: true }, { label: 'cancelOrder', mono: true, main: true }],
    via: ['pikkuRPC.invoke', 'rpc.exposed'],
  },
]

function Lanes() {
  return (
    <figure className="sh-figure sh-lanes">
      <ul aria-label="Three ways a function is called by name">
        {LANES.map((l) => (
          <li key={l.name} className="sh-lane">
            <div className="sh-lane-head">
              <h3 className="display">{l.name}</h3>
              <p>{l.note}</p>
            </div>
            <ol className="sh-lane-steps">
              {l.steps.map((s, i) => (
                <li key={s.label} className={s.main ? 'is-main' : undefined}>
                  {i > 0 && <span className="sh-lane-arrow"><span className="note">{l.via[i - 1]}</span></span>}
                  <span className="sh-lane-box">
                    {s.main && <Pk size={28} color="var(--color-clay)" />}
                    {s.mono ? <code>{s.label}</code> : <span>{s.label}</span>}
                  </span>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
      <figcaption className="note">every one of them runs the callee’s own checks</figcaption>
    </figure>
  )
}

export default function RPCPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="RPC"
            tagline="Call a function by its name, from anywhere."
            art={<CansArt />}
            note="no routes to write"
          >
            <Link to="/docs/wiring/rpcs" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="A function can ask another for help, by name."
            lede="Every function gets rpc on its wire. Inside the shop, the low-stock sweep calls onLowStock for each item that is running out. The same name-based call reaches a function in another deployment, and, for the ones you choose, it reaches the web app through one generated route and a typed client."
            note="the name is the address"
          >
            <Lanes />
          </HowItWorks>
          <ScrollStory
            id="what-it-does"
            title="Here is the web app cancelling an order."
            lede="From the click in the app to the answer coming back, in the order Pikku handles it. The last steps happen to every call between functions too."
            note="scroll, and follow the call"
            items={STORY}
          />
          <ScrollStory
            id="properties"
            alt
            variant="list"
            title="A name and its input is the whole call. Here is what is around it."
            lede="Flags on the function, the calls inside one, the generated client in your app, and the config that switches it on."
            note="expose is the one to think about"
            items={PROPERTIES}
          />
          <section className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} />
            </div>
          </section>
          <Close title="The functions can call each other. Now put an app on top.">
            <Link to="/core/apps" className="btn-ink">Next: web, desktop and mobile apps</Link>
            <Link to="/docs/wiring/rpcs" className="btn-line">RPC in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

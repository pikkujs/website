import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks, Nest } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { PIPELINE, PROPERTY_GROUPS } from './security-page/content'
import './security.css'

/** Calls from several ways in queue at one gate. */
function GateArt() {
  const callers = [
    { y: 112, label: 'HTTP' },
    { y: 186, label: 'MCP' },
    { y: 260, label: 'queue' },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="gateT">
      <title id="gateT">Calls from HTTP, MCP and a queue walk up to one gate with a keyhole. A box marked fn waits behind it.</title>
      <ellipse className="wash" cx="250" cy="200" rx="200" ry="150" />
      {callers.map((c) => (
        <g key={c.label}>
          <path className="ink ink-fill" d={`M20 ${c.y - 22} L104 ${c.y - 24} L106 ${c.y + 22} L22 ${c.y + 24} Z`} />
          <text className="hand" x="63" y={c.y + 8} textAnchor="middle">{c.label}</text>
          <path className="ink ink-clay" d={`M112 ${c.y} C 146 ${c.y}, 150 210, 184 212`} />
        </g>
      ))}
      <path className="ink ink-clay" d="M172 204 L186 212 L172 221" />
      <path className="ink ink-fill" d="M196 330 L196 150 C 196 96, 300 96, 300 150 L300 330 Z" />
      <path className="ink" d="M214 330 L214 156 C 214 118, 282 118, 282 156 L282 330" />
      <circle className="ink ink-clay" cx="248" cy="214" r="12" />
      <path className="ink ink-clay" d="M244 224 L240 252 L257 252 L252 224" />
      <path className="ink" d="M170 330 C 260 326, 360 334, 460 328" />
      <path className="ink ink-fill" d="M346 176 L440 174 L442 252 L348 254 Z" />
      <text className="fn" x="394" y="226" textAnchor="middle">fn</text>
      <path className="ink ink-dash" d="M306 214 C 320 214, 330 214, 340 213" />
    </svg>
  )
}

const RINGS = [
  { title: 'Rate limit', tag: 'HTTP and MCP · 429', text: 'Counted before anything else runs.' },
  { title: 'Middleware', tag: 'global → route → wiring → function', text: 'Sign-in middleware turns a token, key or cookie into a session here.' },
  { title: 'Session', tag: '401', text: 'Who is calling. A function that needs one and has none stops here.' },
  { title: 'Read-only and scopes', tag: '403', text: 'What the session holds: every listed scope, and writes only if it may write.' },
  { title: 'Feature flag', tag: '503', text: 'Whether the feature is on at all. Availability, not permission.' },
  { title: 'Validation', text: 'The input is checked against its schema, so the next ring only sees good input.' },
  { title: 'Permissions', tag: '403', text: 'This caller, on this data. They see the session and the validated input, but not secrets.' },
]

export default function SecurityPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Permissions"
            tagline="Checked at the door, whichever door it came in by."
            art={<GateArt />}
            note="who you are, what you hold, what you may touch"
          >
            <Link to="/core/better-auth" className="btn-ink">First, set up sign-in</Link>
            <Link to="/docs/core-features/permission-guards" className="btn-line">Read the docs</Link>
          </Hero>
          <HowItWorks
            title="A call to cancelOrder meets these rings first."
            lede={<>These checks need to know who is calling, so set that up first: <Link to="/core/better-auth">Better Auth</Link>, which the shop uses, or your own session middleware. Without one, nobody has a session and every function that needs one answers 401. In the shop, cancelOrder asks for the orders:cancel scope and an owner check, isOrderOwner. Rate limits are for HTTP and MCP, but the inner rings live in the function runner, so a queue job or an agent’s tool call gets the same session, scope and permission checks as a web request.</>}
            note="each ring has its own refusal"
          >
            <div className="sh-sec-nest">
              <Nest mascot={false} title="The checks around a function, outermost first" rings={RINGS} centre="cancelOrder" />
            </div>
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Then it goes in, one ring at a time."
            lede="Follow a call in, step by step, in the order the runner does it, mostly with the shop’s cancelOrder. Checks you have not set up are skipped."
            note="follow the call down"
            items={PIPELINE}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="Each ring is a line of settings."
            lede={<>On the function, on the wiring, across the app, and the helpers for signing in and writing checks. <Link to="/core/scopes">Scopes and roles</Link> have a page of their own, and so does <Link to="/core/addons#security">gating an addon</Link>.</>}
            note="most are one line"
            items={PROPERTY_GROUPS}
          />
          <Close
            mascot={false}
            title="The checks are in place. Next, who holds orders:cancel?"
            back={{ to: '/core/better-auth', label: 'Better Auth' }}
            next={{ to: '/core/scopes', label: 'Scopes and roles' }}
          >
            <Link to="/docs/core-features/user-sessions" className="btn-line">Sessions in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

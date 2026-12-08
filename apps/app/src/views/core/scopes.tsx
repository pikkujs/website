import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { FLOW, SETTING_GROUPS, STORY } from './scopes-page/content'

/** A ring of keys, each tagged with a scope, hung from a hook marked with a role. */
function KeysArt() {
  const keys = [
    { x: 118, label: 'orders:read', turn: 14 },
    { x: 240, label: 'orders:cancel', turn: 0 },
    { x: 362, label: 'orders:refund', turn: -14 },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="keysT">
      <title id="keysT">A key ring labelled support carries three keys tagged orders:read, orders:cancel and orders:refund.</title>
      <ellipse className="wash" cx="240" cy="210" rx="210" ry="146" />
      <path className="ink" d="M60 44 C 170 40, 320 48, 424 42 M240 46 L241 74" />
      <circle className="ink ink-clay" cx="241" cy="122" r="48" />
      <text className="hand" x="241" y="130" textAnchor="middle">support</text>
      {keys.map((k) => (
        <g key={k.label} transform={`rotate(${k.turn} ${k.x} 190)`}>
          <circle className="ink ink-fill" cx={k.x} cy="196" r="22" />
          <circle className="ink ink-thin" cx={k.x} cy="196" r="7" />
          <path className="ink" d={`M${k.x} 218 L${k.x + 1} 292 M${k.x + 1} 268 L${k.x + 18} 268 M${k.x + 1} 286 L${k.x + 14} 286`} />
        </g>
      ))}
      {keys.map((k, i) => (
        <g key={k.label}>
          <path className="ink ink-fill" d={`M${34 + i * 142} 320 L${160 + i * 142} 318 L${161 + i * 142} 352 L${35 + i * 142} 354 Z`} />
          <text className="mono" x={98 + i * 142} y="341" textAnchor="middle">{k.label}</text>
        </g>
      ))}
    </svg>
  )
}

export default function ScopesPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Scopes and roles"
            tagline="Name what can be done, group it into roles, and let functions ask for it."
            art={<KeysArt />}
            note="declared in code, granted in the database"
          >
            <Link to="/docs/api/scope-service" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="A scope travels from your code to a session."
            lede={<>Scopes say what a caller may do at all; <Link to="/core/security">permissions</Link> say whether they may do it to this row. Grants are stored against Better Auth’s users, so <Link to="/core/better-auth">set that up first</Link>.</>}
            note="all of them typed"
          >
            <Flow mascot={false} title="From declaring a scope to checking it" stages={FLOW} />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is how support gets to cancel an order."
            lede="The shop’s orders:cancel, from the line that declares it to the function that demands it."
            note="follow the scope down"
            items={STORY}
          />

          <Timeline
            id="settings"
            alt
            grouped
            title="Asking, granting, and tidying up."
            lede="How a scope is required, how people come to hold it, how quickly a change arrives, and what happens to the ones you delete."
            note="a deploy revokes nothing"
            items={SETTING_GROUPS}
          />

          <Close
            mascot={false}
            title="People are sorted. Next, the keys your server holds."
            back={{ to: '/core/security', label: 'Permissions' }}
            next={{ to: '/core/secrets', label: 'Secrets and variables' }}
          >
            <Link to="/docs/core-features/permission-guards" className="btn-line">Permissions in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

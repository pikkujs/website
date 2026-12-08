import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { CATCH_GROUPS, COMMAND_GROUPS, TABLES } from './safety-net-page/content'

/** A function walking a tightrope over a net, the net knotted from the build's checks. */
function NetArt() {
  // the net sags between the posts; its mesh is drawn as diagonals between the two edges
  const sag = (x: number) => Math.round(244 + 48 * Math.sin((Math.PI * (x - 46)) / 390))
  const edge = (dy: number) => {
    const pts = Array.from({ length: 14 }, (_, i) => 46 + i * 30)
    return 'M' + pts.map((x) => `${x} ${sag(x) + dy}`).join(' L')
  }
  const mesh = Array.from({ length: 13 }, (_, i) => 46 + i * 30)
    .map((x) => `M${x} ${sag(x)} L${x + 30} ${sag(x + 30) + 48} M${x + 30} ${sag(x + 30)} L${x} ${sag(x) + 48}`)
    .join(' ')
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="netT">
      <title id="netT">A box marked cancelOrder balanced on a tightrope between two posts, with a net strung underneath labelled pikku all, tsc and versions check.</title>
      <ellipse className="wash" cx="240" cy="190" rx="200" ry="120" />
      <path className="ink ink-fill" d="M28 120 L46 120 L44 372 L30 372 Z" />
      <path className="ink ink-fill" d="M434 120 L452 120 L450 372 L436 372 Z" />
      <path className="ink" d="M37 128 C 160 150, 320 150, 443 128" />
      <path className="ink ink-fill" d="M180 92 L300 90 L302 142 L182 144 Z" />
      <text className="fn" x="241" y="123" textAnchor="middle" style={{ fontSize: 17 }}>cancelOrder</text>
      <path className="ink ink-clay" d={edge(0)} />
      <path className="ink ink-clay" d={edge(48)} />
      <path className="ink ink-thin ink-clay" d={mesh} />
      <text className="hand" x="120" y="350" textAnchor="middle">pikku all</text>
      <text className="hand" x="240" y="362" textAnchor="middle">tsc</text>
      <text className="hand" x="362" y="350" textAnchor="middle">versions check</text>
    </svg>
  )
}

export default function SafetyNetPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="The safety net"
            tagline="Most mistakes show up when you build, long before anyone calls the function."
            art={<NetArt />}
            note="the compiler reads it before your users do"
          >
            <Link to="/docs/pikku-cli/errors" className="btn-ink">Every error code</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="Everything is checked before it runs."
            lede="Pikku reads every function and wiring when it builds. Critical findings stop the build. Errors and warnings are reported, and you choose whether they fail it. The type-check and CI add their own checks on top."
            note="three layers of no"
          >
            <Flow
              mascot={false}
              title="From writing code to running it"
              stages={[
                { title: 'You write', lines: ['a function', 'its route and scopes'] },
                { title: 'pikku all', chips: ['critical: stops', 'error', 'warning'], via: 'inspects' },
                { title: 'Type-check', lines: ['undeclared scopes', 'wrong input types'], via: 'tsc' },
                { title: 'CI', chips: ['pikku validate', 'versions check', '--fail-on-warn'], via: 'then' },
                { title: 'Nothing ran yet', main: true, via: 'all before' },
              ]}
            />
          </HowItWorks>

          <Timeline
            id="what-it-catches"
            grouped
            title="Here is what it catches."
            lede="Each check has its own error page, except the last, which is plain TypeScript. Some always stop the build; others fail it when you ask."
            note="with the code that trips it"
            items={CATCH_GROUPS}
          />

          <Timeline
            id="tables"
            alt
            title="Your tables get the same treatment."
            lede="Declaring tables in TypeScript gets some raised eyebrows, so here is exactly what it does. It turns the declaration into SQL you read and commit, and it will not drop data without being told twice. It works with SQLite, Postgres and MySQL."
            note="it’s only SQL, written for you"
            items={TABLES}
          />

          <Timeline
            id="commands"
            grouped
            title="It all runs from a handful of commands."
            lede="The flags that decide what fails, and the database commands that write and apply migrations."
            note="put these in CI"
            items={COMMAND_GROUPS}
          />

          <Close
            mascot={false}
            title="With the net in place, test how it behaves when it runs."
            back={{ to: '/core/security', label: 'Permissions' }}
            next={{ to: '/core/testing', label: 'Testing' }}
          >
            <Link to="/docs/pikku-cli/errors" className="btn-line">Every error code</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

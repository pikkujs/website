import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { GOTCHAS, SETTING_GROUPS, STORY } from './audit-page/content'
import { AuditFigure } from './audit-page/Figure'

/** An open ledger with dated lines, a pen resting on it, and one line just written. */
function LedgerArt() {
  const rows = [118, 152, 186, 220, 254]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="auT">
      <title id="auT">An open ledger. The left page has dated lines; on the right page the newest line reads order.cancelled, with a pen resting beside it.</title>
      <ellipse className="wash" cx="240" cy="210" rx="216" ry="150" />
      <path className="ink ink-fill" d="M40 78 L236 96 L238 330 L42 312 Z" />
      <path className="ink ink-fill" d="M236 96 L440 74 L438 308 L238 330 Z" />
      {rows.map((y, i) => (
        <g key={y}>
          <text className="mono" x="62" y={y + i * 2} style={{ fontSize: 13 }}>{`10:${String(12 + i * 7)}`}</text>
          <path className="ink ink-thin" d={`M112 ${y - 4 + i * 2} C 150 ${y - 6 + i * 2}, 190 ${y - 2 + i * 2}, 222 ${y - 3 + i * 2}`} />
        </g>
      ))}
      <path className="ink ink-thin" d="M258 128 L420 112 M258 162 L420 146" />
      <text className="mono" x="262" y="204" style={{ fontSize: 15 }}>order.cancelled</text>
      <path className="ink ink-clay" d="M262 216 C 310 210, 360 214, 414 206" />
      <g transform="rotate(-28 400 250)">
        <path className="ink ink-fill" d="M330 244 L452 242 L454 258 L332 260 Z" />
        <path className="ink ink-clay" d="M330 244 L310 252 L332 260" />
      </g>
      <text className="hand" x="140" y="356" textAnchor="middle">who, what, when</text>
    </svg>
  )
}

export default function AuditPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Audit"
            tagline="Mark a function audit: true, and the events it writes are kept with who called it, how, and when."
            art={<LedgerArt />}
            note="a record you can read back"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>
          <HowItWorks
            title="Take one cancelled order."
            lede={<>Support cancels order o_42. Its <Link to="/core/scopes">scope</Link> let it through; the audit is the record that it did. The function says what happened, and Pikku adds who and where.</>}
          >
            <AuditFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Here is that cancellation, from the switch to the trail."
            lede="What the function writes, what Pikku adds, when it is kept, and how to read it back."
            note="follow o_42"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="The switch, the event and the service."
            lede="What a function sets, what each event holds, what an audit service offers, and what query capture does and does not see."
            note="write what you must keep"
            items={SETTING_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close
            mascot={false}
            title="There is a record of what they did. Next, the keys your server holds."
          >
            <Link to="/core/security" className="btn-line">Permissions</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

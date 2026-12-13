import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* One cancelled order. Support cancels it through a function marked audit: true, the function writes
   order.cancelled, Pikku fills in who and where, and the event is kept either when the call ends or at once. */

/** The function card, with its audit switch. */
function Marked() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="120" cy="124" rx="122" ry="112" />
      <path className="ink ink-fill" d="M26 30 L214 26 L216 214 L28 218 Z" />
      <text className="sc-mono sc-small" x="121" y="62" textAnchor="middle">cancelOrderOnRecord</text>
      <path className="ink ink-thin" d="M48 80 L194 78" />
      <path className="ink ink-clay" d="M52 104 L188 101 L189 134 L53 137 Z" />
      <text className="sc-mono" x="121" y="126" textAnchor="middle">audit: true</text>
      <path className="ink ink-thin" d="M56 164 C 100 162, 150 166, 186 163 M56 188 C 90 186, 120 190, 150 187" />
    </g>
  )
}

/** A line written into the ledger. */
function Written() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="120" cy="124" rx="124" ry="112" />
      <path className="ink ink-fill" d="M14 40 L92 50 L94 222 L16 212 Z" />
      <path className="ink ink-fill" d="M92 50 L228 38 L226 210 L94 222 Z" />
      <path className="ink ink-thin" d="M28 76 L80 82 M28 100 L80 106 M28 124 L80 130 M110 80 L210 70 M110 104 L210 94" />
      <Name x={160} y={138} width={70}>o_42</Name>
      <text className="sc-mono sc-small" x="160" y="168" textAnchor="middle">order.cancelled</text>
      <path className="ink ink-clay" d="M114 188 C 140 184, 170 188, 206 182" />
    </g>
  )
}

/** The margin note Pikku adds: who, which function, which trace, when. */
function Stamped() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="120" cy="124" rx="122" ry="112" />
      <path className="ink ink-fill" d="M40 22 L200 18 L204 224 L44 228 Z" />
      {[['who', 'support_7'], ['fn', 'cancelOrder…'], ['trace', '4bf9…'], ['when', '10:42']].map(([k, v], i) => (
        <g key={k}>
          <text className="sc-label" x="60" y={66 + i * 44}>{k}</text>
          <text className="sc-mono sc-small" x="186" y={66 + i * 44} textAnchor="end">{v}</text>
        </g>
      ))}
    </g>
  )
}

/** A tray of letters, sent together at the end. */
function AtTheEnd() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="46" cy="50" rx="54" ry="44" />
      <path className="ink ink-fill" d="M14 44 L80 42 L82 78 L16 80 Z" />
      <path className="ink ink-thin" d="M24 34 L70 32 M28 24 L66 22" />
      <path className="ink ink-clay" d="M48 90 L48 98" />
    </g>
  )
}

/** One letter, held until it is signed for. */
function AtOnce() {
  return (
    <g style={pig('clay')}>
      <ellipse className="wash" cx="46" cy="50" rx="54" ry="44" />
      <path className="ink ink-fill" d="M18 30 L74 28 L76 74 L20 76 Z" />
      <path className="ink ink-clay" d="M30 54 L42 64 L64 40" />
    </g>
  )
}

const TITLE = 'Support cancels order o_42 through cancelOrderOnRecord, which is marked audit: true. The function writes order.cancelled with the order and the reason. Pikku adds who called, which function, which trace and when. With best effort the events are kept together when the call ends; with transactional each one is kept before the function goes on, and a failure fails it.'

export function AuditFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Marked />, title: 'Support cancels', lines: ['through a function', 'marked audit: true'] },
        { art: <Written />, title: 'Written down', lines: ['order.cancelled, with', 'the order and the reason'], via: 'write' },
        { art: <Stamped />, title: 'Filled in', lines: ['who, which function,', 'which trace, and when'], via: 'Pikku' },
      ]}
      fork={{
        note: 'kept',
        items: [
          { art: <AtTheEnd />, label: 'Best effort', text: 'when the call ends' },
          { art: <AtOnce />, label: 'Transactional', text: 'at once, or it fails' },
        ],
      }}
      aside="read back with query"
    />
  )
}

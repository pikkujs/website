import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* One paid order. Stripe's signed event comes in, is checked and queued, the order is marked paid, and the shop
   sends its own signed order.paid to the warehouse, which is either answered or tried again. */

/** Stripe's envelope, sealed with its signature. */
function Incoming() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="120" cy="124" rx="122" ry="110" />
      <path className="ink ink-fill" d="M22 70 L214 64 L218 196 L26 202 Z" />
      <path className="ink" d="M23 71 L120 142 L217 65" />
      <path className="ink ink-thin" d="M26 200 L96 132 M216 194 L146 130" />
      <circle className="ink ink-fill ink-clay" cx="120" cy="146" r="17" />
      <path className="ink" d="M112 146 L118 152 L129 139" />
      <text className="sc-label" x="120" y="44" textAnchor="middle">from Stripe</text>
      <text className="sc-mono sc-small" x="120" y="230" textAnchor="middle">stripe-signature</text>
    </g>
  )
}

/** The route checks the seal, then drops the event on the queue. */
function Checked() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="120" cy="124" rx="122" ry="112" />
      <path className="ink ink-fill" d="M30 24 L210 20 L212 74 L32 78 Z" />
      <text className="sc-mono sc-small" x="121" y="54" textAnchor="middle">/webhooks/stripe</text>
      <path className="ink ink-dash" d="M120 80 L121 112" />
      <path className="ink" d="M112 104 L121 116 L130 104" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} className={`ink ink-fill${i === 0 ? ' ink-clay' : ''}`} d={`M${44 + i * 40} 126 L${72 + i * 40} 125 L${73 + i * 40} 190 L${45 + i * 40} 191 Z`} />
      ))}
      <text className="sc-mono sc-small" x="120" y="220" textAnchor="middle">pikku-incoming-webhooks</text>
    </g>
  )
}

/** The order slip, stamped paid. */
function Paid() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="118" cy="124" rx="124" ry="112" />
      <path className="ink ink-fill" d="M48 16 L190 12 L194 228 L52 232 Z" />
      <Name x={121} y={52} width={110}>order o_42</Name>
      <path className="ink ink-thin" d="M70 84 C 110 82, 150 86, 172 83 M70 106 C 100 104, 130 108, 160 105" />
      <g transform="rotate(-10 122 166)">
        <path className="ink ink-clay" d="M66 140 L178 136 L180 190 L68 194 Z" />
        <text className="sc-title" x="123" y="174" textAnchor="middle">paid</text>
      </g>
    </g>
  )
}

/** A letter that reached the warehouse door. */
function Delivered() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="46" cy="50" rx="54" ry="44" />
      <path className="ink ink-fill" d="M12 30 L82 28 L84 76 L14 78 Z" />
      <path className="ink" d="M13 31 L48 56 L83 29" />
      <path className="ink ink-clay" d="M30 92 L42 100 L66 84" />
    </g>
  )
}

/** The same letter coming round again. */
function Retried() {
  return (
    <g style={pig('clay')}>
      <ellipse className="wash" cx="46" cy="50" rx="54" ry="44" />
      <path className="ink ink-fill" d="M24 34 L72 32 L74 66 L26 68 Z" />
      <path className="ink" d="M25 35 L49 52 L73 33" />
      <path className="ink ink-clay" d="M86 50 C 92 84, 18 96, 10 60 M4 70 L10 58 L20 66" />
    </g>
  )
}

const TITLE = 'Stripe posts payment_intent.succeeded with its signature to /webhooks/stripe. The route checks the signature and puts the event on the pikku-incoming-webhooks queue, and Stripe is answered. A worker runs applyStripeEvent, which marks order o_42 paid. The shop then sends its own order.paid to the warehouse, signed: answered with a 2xx it is delivered, otherwise the queue tries it again.'

export function WebhooksFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Incoming />, title: 'Stripe posts', lines: ['payment_intent.succeeded,', 'signed'] },
        { art: <Checked />, title: 'Checked and queued', lines: ['a bad signature is a 401;', 'Stripe is answered'], via: 'POST' },
        { art: <Paid />, title: 'Marked paid', lines: ['applyStripeEvent runs,', 'then order.paid goes out'], via: 'queue' },
      ]}
      fork={{
        note: 'to the warehouse',
        items: [
          { art: <Delivered />, label: 'Answered 2xx', text: 'delivered' },
          { art: <Retried />, label: 'No answer', text: 'tried again later' },
        ],
      }}
      aside="signed coming in, signed going out"
    />
  )
}

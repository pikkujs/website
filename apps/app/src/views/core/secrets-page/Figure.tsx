import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* The Stripe key: declared without a value, filed in a store, revealed in a factory. Only the client
   reaches the function, so the name stops there. */

/** The key's name in small mono, marked, for the drawings where the full-size one will not fit. */
function Label({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path className="sc-mark" d={`M${x - 69} ${y - 12} L${x + 70} ${y - 14} L${x + 68} ${y + 4} L${x - 70} ${y + 5} Z`} />
      <text className="sc-mono sc-small" x={x} y={y} textAnchor="middle">STRIPE_SECRET_KEY</text>
    </g>
  )
}

/** The declaration: a form whose value box stays empty. */
function Declaration() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="116" cy="124" rx="128" ry="110" />
      <path className="ink ink-fill" d="M18 16 L180 12 L216 46 L218 224 L20 228 Z" />
      <path className="ink ink-thin" d="M180 12 L182 45 L216 46" />
      <text className="sc-mono sc-small" x="36" y="46">defineSecret</text>
      <Name x={118} y={90} width={182}>STRIPE_SECRET_KEY</Name>
      <text className="sc-body" x="36" y="128">shape: its schema</text>
      <text className="sc-body" x="36" y="158">value:</text>
      <path className="ink ink-thin ink-dash" d="M36 170 L200 167 L201 208 L37 211 Z" />
      <text className="sc-note" x="119" y="197" textAnchor="middle">not here</text>
    </g>
  )
}

/** A chest of drawers: the same read, a different drawer in production. */
function Store() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="120" cy="124" rx="130" ry="112" />
      <path className="ink ink-fill" d="M22 24 L216 20 L218 222 L24 226 Z" />
      <path className="ink" d="M36 226 L35 238 M204 224 L205 236" />
      {/* drawers */}
      <path className="ink ink-thin" d="M36 38 L202 35 L203 112 L37 115 Z M36 128 L202 125 L203 208 L37 211 Z" />
      <Label x={120} y={63} />
      <text className="sc-body" x="120" y="88" textAnchor="middle">your env</text>
      <path className="ink" d="M102 101 L138 100" />
      <Label x={120} y={153} />
      <text className="sc-body" x="120" y="178" textAnchor="middle">a vault</text>
      <circle className="ink ink-clay" cx="120" cy="194" r="9" />
      <path className="ink ink-clay" d="M120 194 L126 188" />
    </g>
  )
}

/** The factory: the wrapped key goes in, a client comes out. */
function Factory() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="120" cy="126" rx="132" ry="112" />
      <path className="ink ink-fill" d="M168 74 L169 24 L192 23 L193 90 Z" />
      <path className="ink ink-thin" d="M180 14 C 188 6, 200 14, 208 6" />
      <path className="ink ink-fill" d="M20 188 L20 70 L70 100 L70 70 L120 100 L120 70 L170 100 L170 90 L212 90 L214 186 Z" />
      <path className="ink ink-fill ink-thin" d="M36 112 L190 109 L191 142 L37 145 Z" />
      <text className="sc-mono" x="114" y="133" textAnchor="middle">reveal()</text>
      <Label x={116} y={164} />
      {/* the client coming out */}
      <path className="ink ink-clay" d="M118 176 C 115 184, 115 192, 120 201 M110 193 L121 203 L126 190" />
      <path className="ink ink-fill" d="M88 204 L196 201 L198 238 L90 241 Z" />
      <text className="sc-label" x="143" y="227" textAnchor="middle">client</text>
    </g>
  )
}

/** The function, holding the client and no key. */
function WithClient() {
  return (
    <g style={pig('rose')}>
      <ellipse className="wash" cx="120" cy="124" rx="128" ry="110" />
      <path className="ink ink-fill" d="M30 16 L172 12 L208 46 L210 226 L32 230 Z" />
      <path className="ink ink-thin" d="M172 12 L174 45 L208 46" />
      <path className="ink ink-thin" d="M50 52 C 80 50, 110 54, 142 51 M50 70 C 70 68, 90 72, 112 69" />
      <path className="sc-button" d="M54 92 L184 89 L186 136 L56 139 Z" />
      <text className="sc-button-text" x="120" y="120" textAnchor="middle">client</text>
      {/* the key, struck out */}
      <circle className="ink" cx="88" cy="172" r="12" />
      <path className="ink" d="M100 172 L146 171 M132 172 L132 183 M144 172 L144 180" />
      <path className="ink ink-clay" d="M70 154 L158 192 M158 152 L70 194" />
      <text className="sc-note" x="120" y="216" textAnchor="middle">no key in here</text>
    </g>
  )
}

const TITLE = 'STRIPE_SECRET_KEY is declared with defineSecret, which holds its shape but never its value. The value lives in the secret store: your env while you build, a vault in production. Your factory reads it and reveals it once, to build the client. Your function gets the client, not the key.'

export function SecretsFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Declaration />, title: 'defineSecret', lines: ['a name and a shape,', 'never the value'] },
        { art: <Store />, title: 'The secret store', lines: ['your env while you build,', 'a vault in production'], via: 'lives in' },
        { art: <Factory />, title: 'Your factory', lines: ['reveals it once,', 'to build the client'], via: 'read by' },
        { art: <WithClient />, title: 'Your function', lines: ['gets the client,', 'never the key'], via: 'gives' },
      ]}
    />
  )
}

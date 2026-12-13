import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* Stripe coming into the app: the package, the wiring that names it, its functions under that name,
   and the shop function that calls one. */

/** A full function name with the namespace marked. Mono small, left-anchored so the mark lines up. */
function Spaced({ x, y, fn }: { x: number; y: number; fn: string }) {
  return (
    <g>
      <path className="sc-mark" d={`M${x - 3} ${y - 12} L${x + 56} ${y - 14} L${x + 55} ${y + 4} L${x - 4} ${y + 5} Z`} />
      <text className="sc-mono sc-small" x={x} y={y}>{`stripe:${fn}`}</text>
    </g>
  )
}

/** The command, and the parcel it brings in. */
function Parcel() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="118" cy="128" rx="128" ry="110" />
      <path className="ink ink-fill" d="M16 14 L220 11 L221 52 L17 55 Z" />
      <text className="sc-mono sc-small" x="118" y="38" textAnchor="middle">pikku addons add stripe</text>
      <path className="ink ink-clay" d="M118 62 L119 84 M109 76 L119 87 L128 76" />
      <path className="ink ink-fill" d="M28 118 L60 94 L214 91 L184 115 Z M184 115 L214 91 L216 200 L186 228 Z" />
      <path className="ink ink-fill" d="M28 118 L184 115 L186 228 L30 231 Z" />
      <path className="ink ink-thin" d="M92 117 L124 93 M114 117 L146 93 M92 117 L93 138 L115 137 L114 117" />
      <path className="ink ink-fill ink-thin" d="M42 148 L172 145 L173 214 L43 217 Z" />
      <text className="sc-mono sc-small" x="108" y="170" textAnchor="middle">@pikku/addon-</text>
      <Name x={108} y={199} width={74}>stripe</Name>
    </g>
  )
}

/** The wiring, with the addon plugged into your app under its name, behind your scopes. */
function Wiring() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="118" cy="126" rx="128" ry="110" />
      <path className="ink ink-fill" d="M24 14 L178 10 L214 44 L216 156 L26 160 Z" />
      <path className="ink ink-thin" d="M178 10 L180 43 L214 44" />
      <text className="sc-mono" x="42" y="48">wireAddon</text>
      <text className="sc-mono" x="42" y="88">name:</text>
      <Name x={142} y={88} width={74}>stripe</Name>
      <text className="sc-mono" x="42" y="128">scopes:</text>
      <text className="sc-note" x="152" y="130" textAnchor="middle">you set</text>
      {/* the plug going into your app */}
      <path className="ink" d="M120 158 C 118 166, 122 170, 120 176" />
      <path className="ink ink-fill" d="M102 176 L138 175 L136 196 L104 197 Z" />
      <path className="ink" d="M111 197 L111 211 M129 196 L129 210" />
      <path className="ink ink-fill" d="M40 210 L200 207 L201 240 L41 243 Z" />
      <text className="sc-label" x="120" y="232" textAnchor="middle">your app</text>
    </g>
  )
}

/** The addon's functions, now among yours. The gap between the slips is where the thread passes. */
function Functions() {
  const slips = [
    { fn: 'paymentIntentCreate', y: 40, tilt: -4 },
    { fn: 'refundCreate', y: 158, tilt: 3 },
  ]
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="120" cy="126" rx="132" ry="110" />
      {slips.map((s) => (
        <g key={s.fn} transform={`rotate(${s.tilt} 120 ${s.y + 26})`}>
          <path className="ink ink-fill" d={`M12 ${s.y} L228 ${s.y + 2} L226 ${s.y + 52} L14 ${s.y + 50} Z`} />
          <Spaced x={18} y={s.y + 31} fn={s.fn} />
        </g>
      ))}
      <text className="sc-note" x="118" y="134" textAnchor="middle">no client to write</text>
    </g>
  )
}

/** The shop's checkout function, calling one of them to charge a card. */
function ChargeCard() {
  return (
    <g style={pig('rose')}>
      <ellipse className="wash" cx="128" cy="126" rx="132" ry="112" />
      <path className="ink ink-fill" d="M16 18 L200 14 L236 48 L238 180 L18 184 Z" />
      <path className="ink ink-thin" d="M200 14 L202 47 L236 48" />
      <text className="sc-name" x="36" y="56">chargeCard</text>
      <path className="ink ink-thin" d="M36 78 C 76 76, 116 80, 156 77 M36 96 C 60 94, 90 98, 110 95" />
      <text className="sc-mono sc-small" x="24" y="142">rpc.invoke(</text>
      <Spaced x={24} y={164} fn="paymentIntentCreate" />
      {/* the card being charged */}
      <g transform="rotate(-7 160 208)">
        <path className="ink ink-fill" d="M104 180 L216 178 L217 238 L105 240 Z" />
        <path className="ink" d="M105 194 L216 192" />
        <path className="ink ink-thin" d="M118 207 L140 206 L141 219 L119 220 Z M118 230 L184 229" />
      </g>
    </g>
  )
}

const TITLE = 'pikku addons add stripe brings in @pikku/addon-stripe and writes the wiring: wireAddon with the name stripe, behind the scopes you set. The addon’s functions then join yours as stripe:paymentIntentCreate, stripe:refundCreate and the rest, typed, and the shop’s chargeCard calls one through rpc.invoke.'

export function AddonsFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Parcel />, title: 'Add it', lines: ['a package of functions'] },
        { art: <Wiring />, title: 'Wire it', lines: ['its name becomes', 'the namespace'], via: 'writes' },
        { art: <Functions />, title: 'Its functions', lines: ['join yours as', 'name:function, typed'], via: 'gives you' },
        { art: <ChargeCard />, title: 'Your function', lines: ['checkout calls Stripe', 'like any function'], via: 'called by' },
      ]}
    />
  )
}

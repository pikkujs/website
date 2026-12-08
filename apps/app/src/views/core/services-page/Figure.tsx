import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* How cancelOrder gets its services: the shared factory, the per-call one, the function that names
   what it takes, and what is left when the call ends. kysely is the thread. */

/** A database drum, the shape of kysely here and wherever it turns up again. */
function Drum({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="ink ink-fill" d="M0 9 L1 46 C 4 62, 52 62, 55 45 L56 8" />
      <ellipse className="ink ink-fill" cx="28" cy="9" rx="28" ry="10" />
      <path className="ink ink-thin" d="M1 27 C 8 42, 48 42, 55 26" />
    </g>
  )
}

/** Jobs in a line: queueService. */
function Jobs({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="ink ink-fill" d="M0 18 L28 17 L29 49 L1 50 Z" />
      <path className="ink ink-fill" d="M22 13 L50 12 L51 44 L23 45 Z" />
      <path className="ink ink-fill" d="M44 8 L72 7 L73 39 L45 40 Z" />
      <path className="ink ink-clay" d="M8 62 C 28 60, 46 64, 66 61 M58 55 L68 61 L59 68" />
    </g>
  )
}

/** The factory you write, with what it hands out standing in front of it. */
function SharedFactory() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="118" cy="128" rx="128" ry="112" />
      <path className="ink ink-fill" d="M44 40 L45 12 L62 11 L63 40" />
      <path className="ink ink-thin" d="M54 4 C 62 -8, 76 2, 72 -10" />
      <path className="ink ink-fill" d="M20 114 L21 40 L84 66 L85 39 L148 65 L149 38 L212 64 L213 112 Z" />
      <text className="sc-mono" x="117" y="99" textAnchor="middle">pikkuServices</text>
      <path className="ink ink-clay" d="M117 120 L118 134 M111 128 L118 136 L124 127" />
      <Drum x={40} y={140} />
      <Jobs x={130} y={140} />
      <path className="ink" d="M18 211 C 80 208, 160 213, 218 209" />
      <Name x={68} y={232} width={74}>kysely</Name>
      <text className="sc-mono sc-small" x="168" y="231" textAnchor="middle">queueService</text>
    </g>
  )
}

/** A ticket machine: one slip, torn off for one call. */
function PerCall() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="118" cy="124" rx="122" ry="112" />
      <path className="ink ink-fill" d="M30 38 C 32 14, 70 6, 120 8 C 170 6, 204 16, 204 40 L206 112 L32 114 Z" />
      <text className="sc-mono sc-small" x="118" y="52" textAnchor="middle">pikkuWireServices</text>
      <path className="ink" d="M58 86 L178 84" />
      <path className="ink ink-fill" d="M70 85 L168 84 L170 186 L158 178 L146 188 L132 178 L120 188 L106 179 L94 189 L82 180 L71 188 Z" />
      <text className="sc-mono" x="120" y="122" textAnchor="middle">auditLog</text>
      <path className="ink ink-thin" d="M86 140 C 106 138, 130 142, 154 139 M86 156 C 100 154, 118 158, 136 155" />
      <text className="sc-note" x="120" y="226" textAnchor="middle">one per call</text>
    </g>
  )
}

/** The function, with the two it named plugged in and the one it did not left outside. */
function Asking() {
  return (
    <g style={pig('clay')}>
      <ellipse className="wash" cx="116" cy="124" rx="126" ry="112" />
      <path className="ink ink-fill" d="M24 14 L204 10 L208 190 L26 194 Z" />
      <text className="sc-label" x="116" y="44" textAnchor="middle">cancelOrder</text>
      <path className="ink ink-thin" d="M44 58 L188 56" />
      <text className="sc-mono" x="44" y="88">{'{'}</text>
      <Name x={106} y={116} width={74}>kysely,</Name>
      <text className="sc-mono" x="68" y="146">queueService</text>
      <text className="sc-mono" x="44" y="176">{'}'}</text>
      <path className="ink ink-clay" d="M152 110 L158 118 L170 100 M188 140 L192 147 L202 130" />
      {/* not named, so not handed over */}
      <path className="ink ink-thin ink-dash" d="M66 208 L112 207 L113 236 L67 237 Z M67 209 L90 224 L111 208" />
      <text className="sc-body" x="124" y="228">not named</text>
    </g>
  )
}

/** The call is over: the per-call slip is boxed up, the drum stays standing. */
function AfterTheCall() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="120" cy="128" rx="126" ry="108" />
      <path className="ink ink-fill" d="M22 114 L110 112 L108 200 L26 202 Z" />
      <path className="ink ink-fill" d="M14 96 L116 92 L118 114 L16 118 Z" />
      <text className="sc-mono sc-small" x="66" y="146" textAnchor="middle">auditLog</text>
      <text className="sc-mono" x="66" y="180" textAnchor="middle">close()</text>
      <path className="ink ink-clay" d="M40 80 L46 68 M66 78 L66 62 M90 78 L97 66" />
      <Drum x={146} y={108} />
      <Name x={173} y={194} width={74}>kysely</Name>
      <text className="sc-note" x="174" y="224" textAnchor="middle">stays up</text>
      <path className="ink" d="M12 204 C 80 201, 160 207, 228 203" />
    </g>
  )
}

const TITLE = 'Shared services such as kysely and queueService are built once by pikkuServices, when the app starts. Per-call services are built by pikkuWireServices for one call, only if it needs one. cancelOrder takes the ones it names, kysely and queueService, and nothing more. When the call ends, per-call services with a close() are closed, and shared ones such as kysely stay up.'

export function ServicesFigure() {
  return (
    <div className="svc-figure">
    <Scene
      describe={TITLE}
      stations={[
        { art: <SharedFactory />, title: 'Shared services', lines: ['built once, when', 'the app starts'] },
        { art: <PerCall />, title: 'Per-call services', lines: ['built for one call, only', 'if it needs one'], via: 'then' },
        { art: <Asking />, title: 'cancelOrder', lines: ['takes the ones it names,', 'nothing more'], via: 'by name' },
        { art: <AfterTheCall />, title: 'Closed', lines: ['per-call ones with a close()', 'are closed when the call ends'], via: 'after' },
      ]}
      aside="just plain TypeScript"
    />
    </div>
  )
}

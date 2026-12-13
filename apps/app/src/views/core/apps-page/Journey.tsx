import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* How one function reaches an app: the function, the generated client, the button that calls it,
   then the three places the built app goes. */

/** A sheet of paper with the function on it. Drawn in a 240 × 240 box. */
function FunctionSheet() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="112" cy="128" rx="128" ry="108" />
      <path className="ink ink-fill" d="M36 22 L168 18 L206 56 L208 232 L38 236 Z" />
      <path className="ink ink-thin" d="M168 18 L170 55 L206 56" />
      <Name x={120} y={78}>cancelOrder</Name>
      <path className="ink ink-thin" d="M58 108 C 90 106, 130 110, 170 107 M72 126 C 100 124, 130 128, 156 125" />
      <text className="sc-mono" x="121" y="165" textAnchor="middle">expose: true</text>
      <path className="ink ink-clay" d="M48 164 C 46 138, 110 136, 156 141 C 210 146, 206 182, 138 187 C 70 191, 32 180, 54 150" />
      <path className="ink ink-thin" d="M72 204 C 100 202, 130 206, 160 203 M58 220 C 80 218, 100 222, 118 219" />
    </g>
  )
}

/** Three slips of generated client, fanned out. */
function Clients() {
  const slips = [
    { label: 'RPC client', y: 34, tilt: -5 },
    { label: 'fetch client', y: 98, tilt: 3 },
    { label: 'React Query hooks', y: 162, tilt: -2 },
  ]
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="122" cy="124" rx="126" ry="112" />
      {slips.map((s) => (
        <g key={s.label} transform={`rotate(${s.tilt} 120 ${s.y + 27})`}>
          <path className="ink ink-fill" d={`M30 ${s.y} L212 ${s.y + 2} L210 ${s.y + 54} L32 ${s.y + 52} Z`} />
          <text className="sc-label" x="121" y={s.y + 23} textAnchor="middle">{s.label}</text>
          <text className="sc-mono sc-small" x="121" y={s.y + 43} textAnchor="middle">cancelOrder</text>
        </g>
      ))}
    </g>
  )
}

/** The shop's order page, with the Cancel button being pressed. */
function OrderPage() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="120" cy="130" rx="136" ry="114" />
      <path className="ink ink-fill" d="M14 28 L226 24 L228 224 L16 228 Z" />
      <path className="ink" d="M14 56 L227 52 M30 42 L31 43 M44 42 L45 43 M58 41 L59 42" />
      <text className="sc-label" x="32" y="88">Your order</text>
      <path className="ink ink-thin" d="M32 106 C 70 104, 120 108, 168 105 M32 124 C 60 122, 96 126, 128 123" />
      {/* the button */}
      <path className="sc-button" d="M58 146 L184 142 L186 186 L60 190 Z" />
      <text className="sc-button-text" x="122" y="172" textAnchor="middle">Cancel</text>
      {/* the press */}
      <path className="ink ink-clay" d="M190 136 L202 124 M196 152 L214 148 M176 130 L178 114" />
      <path className="ink ink-fill" d="M166 176 L170 214 L180 204 L188 220 L198 215 L190 200 L204 198 Z" />
      <Name x={80} y={213}>cancelOrder</Name>
    </g>
  )
}

/* Where it goes. Pictures for the fork. */

function InBrowser() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="44" cy="48" rx="52" ry="44" />
      <path className="ink ink-fill" d="M8 18 L84 16 L86 78 L10 80 Z" />
      <path className="ink ink-thin" d="M8 32 L85 30 M18 24 L19 25 M27 24 L28 25 M22 48 L68 47 M22 62 L54 61" />
    </g>
  )
}

function OnDevices() {
  return (
    <g style={pig('rose')}>
      <ellipse className="wash" cx="46" cy="50" rx="54" ry="44" />
      <path className="ink ink-fill" d="M8 22 L66 20 L67 64 L9 66 Z" />
      <path className="ink ink-fill" d="M0 66 L76 64 L70 75 L7 76 Z" />
      <path className="ink ink-fill" d="M58 38 L86 37 L87 88 L59 89 Z" />
      <path className="ink ink-thin" d="M68 81 L77 81" />
    </g>
  )
}

function InBinary() {
  return (
    <g style={pig('clay')}>
      <ellipse className="wash" cx="46" cy="50" rx="56" ry="46" />
      <path className="ink ink-fill ink-clay" d="M10 36 L68 34 L70 88 L12 90 Z" />
      <path className="ink ink-fill ink-clay" d="M10 36 L26 18 L84 16 L68 34 Z M68 34 L84 16 L86 68 L70 88 Z" />
      <path className="ink ink-clay ink-thin" d="M40 35 L56 17 M40 35 L41 89" />
    </g>
  )
}

const TITLE = 'cancelOrder, a function with expose: true, goes through pikku all into a typed SDK: an RPC client, a fetch client and React Query hooks. The web app imports it and the order page’s Cancel button calls it. The built app then ships three ways: to a browser on the same origin, to desktop and mobile with Tauri, or inside one standalone binary. Cloudflare, AWS and Azure deploy the API only.'

export function Journey() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <FunctionSheet />, title: 'Your function', lines: ['one flag lets apps call it'] },
        { art: <Clients />, title: 'Typed SDK', lines: ['written for you, typed', 'from the function'], via: 'pikku all' },
        { art: <OrderPage />, title: 'The web app', lines: ['Vite and React; the order', 'page’s button calls it by name'], via: 'import' },
      ]}
      fork={{
        note: 'built once',
        items: [
          { art: <InBrowser />, label: 'Browser', text: 'same origin' },
          { art: <OnDevices />, label: 'Tauri', text: 'desktop and mobile' },
          { art: <InBinary />, label: 'One binary', text: 'API and app inside' },
        ],
      }}
      aside="Cloudflare · AWS · Azure: API only"
    />
  )
}

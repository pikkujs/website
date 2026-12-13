import React from 'react'
import '@/components/Story/scene.css'
import { Name, pig } from '@/components/Story/Scene'

/* A call to cancelOrder passing the checks, outermost first. Each station is a drawn check with the
   stamp a refused caller gets. Four across and two down on a wide screen, one column on a phone.
   Art lives in a 240 × 180 box; the thread passes through it at y = 100. */

type Gate = { title: string; tag?: string; lines: [string, string]; code?: string; art: React.ReactNode }

/** What a refused caller is sent: a rubber stamp, top right of the check. */
function Refusal({ code }: { code: string }) {
  return (
    <g transform="rotate(9 200 30)">
      <path className="ink ink-fill ink-clay" d="M174 12 L226 10 L228 46 L176 48 Z" />
      <text className="sc-name" x="201" y="35" textAnchor="middle">{code}</text>
    </g>
  )
}

/** A turnstile with a tally of calls. */
function Turnstile() {
  return (
    <g>
      <path className="ink ink-fill" d="M52 54 L86 52 L88 172 L54 174 Z" />
      <path className="ink" d="M87 100 L168 99 M87 100 L146 58 M87 100 L146 142" />
      <circle className="ink ink-fill" cx="87" cy="100" r="12" />
      <path className="ink ink-thin ink-clay" d="M96 20 L97 42 M108 20 L109 42 M120 19 L121 41 M132 19 L133 41 M90 38 L140 22" />
      <path className="ink" d="M36 174 C 80 172, 130 176, 176 173" />
    </g>
  )
}

/** Wrappers inside wrappers, and the cookie that comes through as a session. */
function Layers() {
  return (
    <g>
      <path className="ink ink-fill" d="M40 172 L40 76 C 40 4, 190 4, 190 76 L190 172 Z" />
      <path className="ink ink-thin" d="M56 172 L56 80 C 56 26, 174 26, 174 80 L174 172" />
      <path className="ink ink-thin" d="M72 172 L72 86 C 72 48, 158 48, 158 86 L158 172" />
      <path className="ink ink-thin" d="M88 172 L88 92 C 88 70, 142 70, 142 92 L142 172" />
      <path className="ink ink-fill" d="M115 108 C 130 106, 141 118, 138 130 C 142 145, 126 153, 115 148 C 101 152, 90 140, 95 129 C 90 117, 102 107, 115 108 Z" />
      <path className="ink ink-thin ink-clay" d="M106 121 L108 123 M122 119 L124 120 M117 133 L119 135 M104 139 L106 140" />
    </g>
  )
}

/** A badge being asked for at the window. */
function Badge() {
  return (
    <g>
      <path className="ink" d="M92 14 C 98 34, 110 44, 116 56 M146 14 C 140 34, 130 44, 124 56" />
      <path className="ink ink-fill" d="M52 58 L186 55 L188 160 L54 163 Z" />
      <path className="ink ink-fill ink-thin" d="M106 50 L134 49 L135 68 L107 69 Z" />
      <circle className="ink" cx="88" cy="96" r="14" />
      <path className="ink" d="M68 142 C 70 108, 108 108, 110 141 Z" />
      <text className="sc-note" x="146" y="108" textAnchor="middle">who?</text>
      <path className="ink ink-thin" d="M122 128 L170 126 M122 142 L156 141" />
    </g>
  )
}

/** A padlock, with the scope it asks for on a tag. */
function Padlock() {
  return (
    <g>
      <path className="ink" d="M92 80 L92 54 C 92 14, 148 14, 148 54 L148 80" />
      <path className="ink ink-fill" d="M70 80 L170 78 L172 148 L72 150 Z" />
      <circle className="ink ink-clay" cx="121" cy="104" r="9" />
      <path className="ink ink-clay" d="M118 112 L115 130 L128 130 L124 112" />
      <path className="ink ink-fill" d="M58 154 L184 152 L185 178 L59 180 Z" />
      <text className="sc-mono sc-small" x="121" y="171" textAnchor="middle">orders:cancel</text>
    </g>
  )
}

/** A wall switch, on or off. */
function Switch() {
  return (
    <g>
      <path className="ink ink-fill" d="M62 36 L170 33 L172 168 L64 171 Z" />
      <path className="ink" d="M96 70 L138 69 L139 138 L97 139 Z" />
      <path className="ink ink-fill ink-clay" d="M100 108 L135 107 L136 135 L101 136 Z" />
      <text className="sc-label" x="117" y="60" textAnchor="middle">on</text>
      <text className="sc-label" x="117" y="161" textAnchor="middle">off</text>
    </g>
  )
}

/** The input form, ticked off against its schema. */
function Schema() {
  return (
    <g>
      <path className="ink ink-fill" d="M60 24 L176 21 L178 172 L62 175 Z" />
      <text className="sc-mono sc-small" x="119" y="48" textAnchor="middle">input</text>
      {[68, 100, 132].map((y) => (
        <g key={y}>
          <path className="ink ink-thin" d={`M76 ${y} L94 ${y - 1} L95 ${y + 17} L77 ${y + 18} Z`} />
          <path className="ink ink-clay" d={`M80 ${y + 7} L86 ${y + 13} L100 ${y - 4}`} />
          <path className="ink ink-thin" d={`M108 ${y + 10} C 124 ${y + 8}, 142 ${y + 12}, 160 ${y + 9}`} />
        </g>
      ))}
    </g>
  )
}

/** A glass held over an order: is it this caller's? */
function Owner() {
  return (
    <g>
      <path className="ink ink-fill" d="M40 30 L150 27 L152 168 L42 171 Z" />
      <text className="sc-label" x="58" y="58">order</text>
      <path className="ink ink-thin" d="M58 76 C 80 74, 104 78, 132 75 M58 94 C 74 92, 90 96, 108 93" />
      <circle className="ink ink-fill" cx="136" cy="118" r="38" />
      <path className="ink" d="M163 146 L192 176" />
      <text className="sc-note" x="136" y="126" textAnchor="middle">yours?</text>
    </g>
  )
}

/** The function at the centre of it all. */
function Target() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="120" cy="100" rx="122" ry="94" />
      <path className="ink ink-fill ink-clay" d="M44 20 L166 16 L200 50 L202 172 L46 176 Z" />
      <path className="ink ink-thin ink-clay" d="M166 16 L168 49 L200 50" />
      <Name x={122} y={82}>cancelOrder</Name>
      <path className="ink ink-thin" d="M64 108 C 94 106, 134 110, 178 107 M64 126 C 90 124, 120 128, 152 125 M64 144 C 80 142, 100 146, 122 143" />
    </g>
  )
}

const GATES: Gate[] = [
  { title: 'Rate limit', tag: 'HTTP and MCP', code: '429', lines: ['counted before anything', 'else runs'], art: <Turnstile /> },
  { title: 'Middleware', tag: 'global → route → wiring → function', lines: ['sign-in turns a token, key', 'or cookie into a session'], art: <Layers /> },
  { title: 'Session', code: '401', lines: ['who is calling; needed but', 'missing, it stops here'], art: <Badge /> },
  { title: 'Read-only and scopes', code: '403', lines: ['every listed scope, and', 'writes only if it may write'], art: <Padlock /> },
  { title: 'Feature flag', code: '503', lines: ['is the feature on at all?', 'availability, not permission'], art: <Switch /> },
  { title: 'Validation', lines: ['input meets its schema, so', 'only good input goes on'], art: <Schema /> },
  { title: 'Permissions', code: '403', lines: ['this caller, on this data:', 'session and input, no secrets'], art: <Owner /> },
]

const DESCRIBE = 'The checks a call to cancelOrder passes, outermost first. Rate limit, for HTTP and MCP, refuses with 429 before anything else runs. Middleware runs global, then route, then wiring, then function, and sign-in middleware turns a token, key or cookie into a session. Session: a function that needs one and has none stops with 401. Read-only and scopes: the session must hold every listed scope, and may write only if allowed to, else 403. Feature flag: 503 when the feature is off, which is availability and not permission. Validation checks the input against its schema. Permissions check this caller on this data, seeing the session and validated input but not secrets, else 403. Then cancelOrder runs.'

/** One check with its words. */
function Station({ gate }: { gate: Gate }) {
  const top = gate.tag ? 252 : 236
  return (
    <g>
      <g style={pig('slate')}>
        <ellipse className="wash" cx="116" cy="100" rx="112" ry="90" />
        {gate.art}
      </g>
      {gate.code && <Refusal code={gate.code} />}
      <text className="sc-title" x="120" y="212" textAnchor="middle">{gate.title}</text>
      {gate.tag && <text className="sc-mono sc-small" x="120" y="232" textAnchor="middle">{gate.tag}</text>}
      {gate.lines.map((l, i) => (
        <text key={l} className="sc-body" x="120" y={top + i * 21} textAnchor="middle">{l}</text>
      ))}
    </g>
  )
}

function End() {
  return (
    <g>
      <Target />
      <text className="sc-title" x="120" y="212" textAnchor="middle">Your function</text>
      <text className="sc-body" x="120" y="236" textAnchor="middle">it asks for orders:cancel</text>
      <text className="sc-body" x="120" y="257" textAnchor="middle">and isOrderOwner</text>
    </g>
  )
}

const STEP = 296
const SECOND = 390
const ROW = 356

const across = (x: number, y: number, i: number) => {
  const d = i % 2 ? -12 : 12
  return `M${x} ${y} C ${x + 24} ${y - d}, ${x + 54} ${y + d}, ${x + 80} ${y - 2} M${x + 69} ${y - 11} L${x + 82} ${y - 2} L${x + 70} ${y + 7}`
}

export function Gates() {
  const wideW = 3 * STEP + 240
  const at = (i: number) => ({ x: (i % 4) * STEP, y: 40 + (i < 4 ? 0 : SECOND) })
  return (
    <figure className="sc">
      <svg className="sc-wide" viewBox={`0 0 ${wideW} ${SECOND + 352}`} role="img" aria-label={DESCRIBE}>
        <text className="sc-note" x="0" y="24">a call comes in, outermost check first</text>
        {GATES.map((g, i) => (
          <g key={g.title} transform={`translate(${at(i).x} ${at(i).y})`}>
            <Station gate={g} />
          </g>
        ))}
        <g transform={`translate(${at(7).x} ${at(7).y})`}><End /></g>
        {[0, 1, 2, 4, 5, 6].map((i) => (
          <path key={i} className="sc-thread" d={across(at(i).x + 224, at(i).y + 100, i)} />
        ))}
        {/* round the end of the first row and back to the start of the second */}
        <path className="sc-thread" d={`M${wideW - 22} 140 C ${wideW + 30} 140, ${wideW + 24} 250, ${wideW - 6} 318 C ${wideW - 40} 384, ${wideW - 200} 356, 560 366 C 380 376, 140 350, 122 424 M112 412 L122 427 L133 413`} />
        <text className="sc-note sc-aside" x={wideW / 2} y={SECOND + 344} textAnchor="middle">a stamp is what a refused caller gets back</text>
      </svg>

      <svg className="sc-narrow" viewBox={`0 0 320 ${8 * ROW + 20}`} role="img" aria-label={DESCRIBE}>
        <text className="sc-note" x="160" y="22" textAnchor="middle">a call comes in, outermost first</text>
        {GATES.map((g, i) => (
          <g key={g.title} transform={`translate(40 ${40 + i * ROW})`}>
            <Station gate={g} />
          </g>
        ))}
        <g transform={`translate(40 ${40 + 7 * ROW})`}><End /></g>
        {Array.from({ length: 7 }, (_, i) => {
          const y = 40 + i * ROW + 304
          return <path key={i} className="sc-thread" d={`M160 ${y} C ${i % 2 ? 174 : 146} ${y + 14}, ${i % 2 ? 146 : 174} ${y + 28}, 160 ${y + 46} M151 ${y + 35} L160 ${y + 48} L170 ${y + 36}`} />
        })}
        <text className="sc-note sc-aside" x="160" y={8 * ROW + 6} textAnchor="middle">a stamp: what a refused caller gets</text>
      </svg>
    </figure>
  )
}

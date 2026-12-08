import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* One run: the declared person, her sign-in, her at the screen choosing what to do, and what the
   run turned up. Susan is the thread. */

/** Susan's card: who she is, what she may do, how she behaves and what she wants. */
function ProfileCard() {
  return (
    <g style={pig('rose')}>
      <ellipse className="wash" cx="116" cy="124" rx="126" ry="112" />
      <path className="ink ink-fill" d="M20 22 L210 18 L213 224 L22 228 Z" />
      <path className="ink ink-fill" d="M38 40 L94 39 L96 102 L40 103 Z" />
      <circle className="ink" cx="67" cy="64" r="13" />
      <path className="ink" d="M48 102 C 48 74, 88 74, 88 101 M54 60 C 56 44, 82 46, 80 62 M62 66 L63 67 M73 66 L74 67" />
      <Name x={152} y={78} width={70}>Susan</Name>
      <path className="ink ink-thin" d="M38 120 C 90 118, 140 122, 194 119" />
      <text className="sc-label" x="38" y="146">customer</text>
      <text className="sc-label" x="38" y="173">careless</text>
      <text className="sc-body" x="38" y="198">weekly order in</text>
      <text className="sc-body" x="38" y="216">five minutes</text>
    </g>
  )
}

/** A door standing open, and the session she gets on the way in. */
function Door() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="116" cy="124" rx="122" ry="114" />
      <path className="ink ink-fill" d="M26 16 L138 14 L140 220 L28 222 Z" />
      <path className="ink ink-fill" d="M28 17 L102 40 L104 236 L29 221 Z" />
      <circle className="ink ink-clay" cx="86" cy="136" r="6" />
      <path className="ink" d="M20 222 C 80 219, 160 224, 218 220" />
      <g transform="rotate(-8 152 112)">
        <path className="ink ink-fill ink-clay" d="M110 82 L196 80 L197 146 L111 148 Z" />
        <text className="sc-label" x="154" y="106" textAnchor="middle">session</text>
        <Name x={154} y={134} width={64}>Susan</Name>
      </g>
      <text className="sc-note" x="187" y="184" textAnchor="middle">no</text>
      <text className="sc-note" x="187" y="206" textAnchor="middle">password</text>
    </g>
  )
}

/** Susan from behind, at a screen of your functions, picking her own way through them. */
function AtTheScreen() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="118" cy="124" rx="130" ry="114" />
      <path className="ink ink-fill" d="M20 14 L214 10 L216 150 L22 154 Z" />
      <text className="sc-mono sc-small" x="36" y="42">listItems</text>
      <text className="sc-mono sc-small" x="130" y="76">getBasket</text>
      <text className="sc-mono sc-small" x="40" y="126">createOrder</text>
      <path className="ink ink-clay ink-dash" d="M108 40 C 152 34, 176 40, 168 60 M138 84 C 108 96, 70 86, 74 110" />
      <path className="ink ink-fill" d="M130 112 L134 134 L140 128 L147 138 L153 134 L146 125 L156 123 Z" />
      <path className="ink" d="M104 153 L101 170 M132 153 L136 169" />
      {/* the person */}
      <circle className="ink ink-fill" cx="170" cy="180" r="24" />
      <path className="ink ink-fill" d="M124 238 C 126 190, 214 190, 218 237 Z" />
      <path className="ink" d="M150 170 C 156 150, 190 152, 192 176" />
      <text className="sc-note" x="66" y="200" textAnchor="middle">what next?</text>
      <path className="ink ink-thin" d="M16 238 C 80 235, 160 240, 226 236" />
    </g>
  )
}

/** The report, with the three things that count as a finding flagged on it. */
function Findings() {
  const rows = [['server error'], ['request failed'], ['success her', 'roles don’t allow']]
  const ys = [76, 124, 172]
  return (
    <g style={pig('clay')}>
      <ellipse className="wash" cx="118" cy="124" rx="128" ry="114" />
      <path className="ink ink-fill" d="M20 14 L212 10 L214 230 L22 234 Z" />
      <Name x={116} y={46} width={70}>Susan</Name>
      {rows.map((r, i) => (
        <g key={r[0]}>
          <path className="ink" d={`M34 ${ys[i] + 16} L35 ${ys[i] - 12}`} />
          <path className="ink ink-clay ink-fill" d={`M35 ${ys[i] - 12} L55 ${ys[i] - 6} L35 ${ys[i] + 2} Z`} />
          {r.map((l, j) => (
            <text key={l} className="sc-label" x="63" y={ys[i] + 4 + j * 22}>{l}</text>
          ))}
        </g>
      ))}
    </g>
  )
}

const TITLE = 'Susan is declared once, with roles, a temperament and goals: a customer, careless, who wants the weekly order done in five minutes. She signs in, without a password, to a real session on your app. She works your API, such as listItems, getBasket and createOrder, with an LLM picking each action. The findings are what came back that should not have: a server error, a request that failed, or a success her roles do not allow.'

export function VirtualUsersFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <ProfileCard />, title: 'A declared person', lines: ['roles, temperament, goals'] },
        { art: <Door />, title: 'Signs in', lines: ['a real session on your app'], via: 'then' },
        { art: <AtTheScreen />, title: 'Works your API', lines: ['an LLM picks each action'], via: 'as them' },
        { art: <Findings />, title: 'Findings', lines: ['what came back that', 'should not have'], via: 'reports' },
      ]}
      aside="not a test runner"
    />
  )
}

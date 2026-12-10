import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* A feature, one of its scenarios told in steps, the three surfaces it can be run on, and the
   report. shopperBuysAnItem, from the shop's own feature, is the thread. */

/** A folder with the shop's scenarios filed in it. */
function Folder() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="116" cy="128" rx="126" ry="110" />
      <path className="ink ink-fill" d="M20 58 L22 28 L96 26 L108 46 L208 44 L212 220 L24 224 Z" />
      <text className="sc-label" x="58" y="47" textAnchor="middle">Shop</text>
      <g transform="rotate(-4 114 90)">
        <path className="ink ink-fill" d="M42 62 L188 60 L189 128 L43 130 Z" />
        <path className="ink ink-thin" d="M58 80 C 90 78, 120 82, 160 79" />
      </g>
      <g transform="rotate(3 118 108)">
        <path className="ink ink-fill" d="M36 90 L200 88 L201 158 L37 160 Z" />
        <path className="ink ink-thin" d="M54 106 C 90 104, 130 108, 176 105" />
      </g>
      <path className="ink ink-fill" d="M20 130 L212 127 L214 220 L24 224 Z" />
      <Name x={117} y={180} width={178}>shopperBuysAnItem</Name>
    </g>
  )
}

/** The story page, with the signed-in person who tells it. */
function Story() {
  return (
    <g style={pig('clay')}>
      <ellipse className="wash" cx="116" cy="126" rx="126" ry="114" />
      <path className="ink ink-fill" d="M22 18 L208 14 L212 228 L24 232 Z" />
      <circle className="ink ink-fill" cx="52" cy="46" r="11" />
      <path className="ink ink-fill" d="M34 78 C 36 58, 68 58, 70 77 Z" />
      <path className="ink ink-clay" d="M80 56 L88 64 L102 44" />
      <text className="sc-body" x="108" y="60">signed in</text>
      <path className="ink ink-thin" d="M40 92 C 90 90, 140 94, 194 91" />
      {['given …', 'when …', 'then …'].map((s, i) => (
        <g key={s} transform={`translate(0 ${i * 32})`}>
          <path className="ink ink-thin" d="M40 111 L52 110 L53 122 L41 123 Z" />
          <text className="sc-mono" x="66" y="122">{s}</text>
        </g>
      ))}
      <path className="ink ink-thin" d="M40 207 L52 206 L53 218 L41 219 Z" />
      <text className="sc-mono" x="66" y="218">or an RPC</text>
    </g>
  )
}

/** The three ways to drive the same story: the API, a real browser, a command line. */
function Surfaces() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="118" cy="124" rx="124" ry="114" />
      {/* the API: a plug */}
      <path className="ink ink-fill" d="M44 20 L86 19 L88 60 L45 61 Z" />
      <path className="ink" d="M86 29 L104 28 M87 50 L105 49 M44 40 C 30 42, 28 52, 18 50" />
      <text className="sc-mono" x="122" y="46">default</text>
      {/* a browser window */}
      <path className="ink ink-fill" d="M20 86 L108 84 L110 150 L22 152 Z" />
      <path className="ink ink-thin" d="M20 100 L109 98 M30 92 L31 93 M40 92 L41 93" />
      <path className="ink ink-clay" d="M44 124 L54 134 L76 110" />
      <text className="sc-mono" x="122" y="124">browser</text>
      {/* a terminal */}
      <path className="ink ink-fill" d="M20 170 L108 168 L110 230 L22 232 Z" />
      <path className="ink" d="M34 186 L48 196 L35 208 M56 212 L84 211" />
      <text className="sc-mono" x="122" y="206">cli</text>
    </g>
  )
}

/** The printed result: stamped, with the exit code at the foot. */
function Report() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="118" cy="124" rx="126" ry="112" />
      <path className="ink ink-fill" d="M22 16 L210 12 L212 214 L192 204 L170 218 L146 205 L122 220 L98 206 L74 220 L50 207 L24 218 Z" />
      <Name x={117} y={48} width={178}>shopperBuysAnItem</Name>
      <path className="ink ink-thin" d="M42 70 C 90 68, 140 72, 192 69 M42 88 C 80 86, 110 90, 150 87" />
      <g transform="rotate(-6 76 130)">
        <path className="ink ink-clay" d="M42 110 L108 109 L110 146 L44 147 Z" />
        <text className="sc-label" x="76" y="135" textAnchor="middle">PASS</text>
      </g>
      <text className="sc-body" x="120" y="134">or</text>
      <g transform="rotate(5 170 128)">
        <path className="ink ink-thin ink-dash" d="M140 109 L198 108 L200 146 L142 147 Z" />
        <text className="sc-label" x="170" y="134" textAnchor="middle">FAIL</text>
      </g>
      <path className="ink ink-thin ink-dash" d="M38 162 C 90 160, 140 164, 196 161" />
      <text className="sc-mono" x="117" y="188" textAnchor="middle">exit code</text>
    </g>
  )
}

const TITLE = 'A feature is a named group of scenarios, such as the Shop feature holding shopperBuysAnItem. A scenario is one story told by signed-in people, made of steps: a named given, when or then, or an RPC. It runs on a surface: default, browser or cli. The report says pass or fail, and gives an exit code.'

export function TestingFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Folder />, title: 'Feature', lines: ['a named group of scenarios'] },
        { art: <Story />, title: 'Scenario', lines: ['one story, told by signed-in', 'people, made of steps'], via: 'holds' },
        { art: <Surfaces />, title: 'Surface', lines: ['where the steps run'], via: 'run on' },
        { art: <Report />, title: 'Report', lines: ['pass or fail,', 'and an exit code'], via: 'gives' },
      ]}
      aside="no mocked app"
    />
  )
}

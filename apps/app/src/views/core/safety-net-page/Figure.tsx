import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* What stands between writing cancelOrder and running it: the build's inspection, the type-check,
   then CI. All of it happens before anything runs. */

/** The function, with its route and scopes written under it. */
function Written() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="116" cy="126" rx="124" ry="112" />
      <path className="ink ink-fill" d="M30 20 L170 16 L204 50 L206 222 L32 226 Z" />
      <path className="ink ink-thin" d="M170 16 L172 49 L204 50" />
      <Name x={112} y={70}>cancelOrder</Name>
      <path className="ink ink-thin" d="M52 94 C 90 92, 130 96, 178 93 M52 112 C 80 110, 110 114, 146 111" />
      <path className="ink ink-thin ink-dash" d="M48 132 C 90 130, 140 134, 188 131" />
      <text className="sc-label" x="54" y="162">its route</text>
      <text className="sc-label" x="54" y="196">its scopes</text>
      {/* the pencil */}
      <path className="ink ink-fill" d="M166 204 L214 150 L228 162 L180 216 L162 222 Z" />
      <path className="ink ink-thin" d="M166 204 L180 216" />
    </g>
  )
}

/** The first net, with three findings lying in it. */
function Inspected() {
  return (
    <g style={pig('clay')}>
      <ellipse className="wash" cx="118" cy="132" rx="126" ry="108" />
      <path className="ink ink-fill" d="M12 70 L22 70 L24 224 L14 225 Z M214 68 L224 68 L222 222 L212 223 Z" />
      <path className="ink ink-clay" d="M18 130 C 60 218, 174 220, 218 128" />
      <path className="ink ink-clay ink-thin" d="M18 130 C 80 154, 160 156, 218 128 M40 142 L74 190 M70 148 L118 197 M110 150 L158 191 M152 148 L188 173 M196 138 L160 190 M166 147 L116 197 M126 150 L76 191 M82 150 L48 172" />
      <g transform="rotate(-5 116 40)">
        <path className="ink ink-fill ink-clay" d="M42 22 L190 20 L192 58 L44 60 Z" />
        <text className="sc-label" x="117" y="46" textAnchor="middle">critical: stops</text>
      </g>
      <g transform="rotate(-10 76 110)">
        <path className="ink ink-fill" d="M42 94 L108 93 L109 126 L43 127 Z" />
        <text className="sc-label" x="76" y="116" textAnchor="middle">error</text>
      </g>
      <g transform="rotate(9 160 112)">
        <path className="ink ink-fill" d="M118 96 L202 95 L203 128 L119 129 Z" />
        <text className="sc-label" x="161" y="118" textAnchor="middle">warning</text>
      </g>
      <path className="ink ink-thin" d="M92 66 L90 80 M122 68 L122 84 M152 66 L156 80" />
    </g>
  )
}

/** A shape sorter: a scope nobody declared and an input of the wrong shape don't go through. */
function TypeChecked() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="116" cy="128" rx="124" ry="112" />
      <g transform="rotate(-4 116 44)">
        <path className="ink ink-fill" d="M22 40 L42 15 L212 12 L214 66 L44 69 Z" />
        <circle className="ink ink-thin" cx="42" cy="40" r="5" />
        <text className="sc-mono" x="130" y="46" textAnchor="middle">orders:cancle</text>
        <path className="ink ink-clay" d="M62 43 C 100 39, 160 45, 198 37" />
      </g>
      {/* a square peg over a round hole */}
      <path className="ink ink-fill" d="M92 84 L140 82 L142 128 L94 130 Z" />
      <path className="ink ink-clay" d="M154 92 L172 110 M172 92 L154 110" />
      <path className="ink ink-fill" d="M22 162 L50 140 L186 138 L212 160 L214 214 L24 218 Z" />
      <path className="ink ink-thin" d="M22 162 L212 160" />
      <ellipse className="ink" cx="117" cy="150" rx="28" ry="8" />
      <text className="sc-mono" x="118" y="196" textAnchor="middle">tsc</text>
    </g>
  )
}

/** The CI clipboard: the checks it adds. */
function Checklist() {
  const rows = ['pikku validate', 'versions check', '--fail-on-warn']
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="118" cy="128" rx="124" ry="114" />
      <path className="ink ink-fill" d="M24 24 L212 20 L214 230 L26 234 Z" />
      <path className="ink ink-fill" d="M84 12 L152 10 L154 38 L86 40 Z" />
      <text className="sc-mono sc-small" x="118" y="70" textAnchor="middle">cancelOrder</text>
      {rows.map((r, i) => (
        <g key={r} transform={`translate(0 ${i * 46})`}>
          <path className="ink ink-thin" d="M38 94 L56 93 L57 112 L39 113 Z" />
          <path className="ink ink-clay" d="M41 101 L47 108 L61 89" />
          <text className="sc-mono sc-small" x="68" y="108">{r}</text>
        </g>
      ))}
    </g>
  )
}

const TITLE = 'You write a function, its route and scopes. pikku all inspects them: critical findings stop the build, and errors and warnings are reported. The type-check then catches undeclared scopes and wrong input types. CI adds pikku validate, versions check and --fail-on-warn. All of this happens before anything has run.'

export function SafetyNetFigure() {
  return (
    <div className="sn-figure">
    <Scene
      describe={TITLE}
      stations={[
        { art: <Written />, title: 'You write', lines: ['a function, its route', 'and scopes'] },
        { art: <Inspected />, title: 'pikku all', lines: ['critical stops the build;', 'you choose for the rest'], via: 'inspects' },
        { art: <TypeChecked />, title: 'Type-check', lines: ['undeclared scopes,', 'wrong input types'], via: 'tsc' },
        { art: <Checklist />, title: 'CI', lines: ['adds its own checks', 'on top'], via: 'then' },
      ]}
      aside="three layers of no, and nothing has run yet"
    />
    </div>
  )
}

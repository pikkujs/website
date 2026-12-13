import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* The shop's password reset: the template files, the renderer made from them, the call that sends
   it, then where the message goes in development and in production. reset-password is the thread. */

/** Two sheets out of the emails package: the component with its classes, and the words. */
function TemplateFiles() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="118" cy="124" rx="126" ry="114" />
      <path className="ink ink-fill" d="M16 30 L18 12 L90 10 L102 28 L214 26 L216 226 L18 230 Z" />
      <text className="sc-mono sc-small" x="30" y="50">packages/emails/</text>
      <path className="ink ink-fill" d="M30 64 L202 60 L204 156 L32 160 Z" />
      <Name x={116} y={90} width={150}>reset-password</Name>
      <text className="sc-mono sc-small" x="116" y="112" textAnchor="middle">.tsx</text>
      <path className="ink ink-thin" d="M48 124 C 90 122, 130 126, 184 123" />
      <text className="sc-mono" x="117" y="147" textAnchor="middle">bg-primary</text>
      <g transform="rotate(-3 116 194)">
        <path className="ink ink-fill" d="M42 174 L194 172 L195 214 L43 216 Z" />
        <text className="sc-mono sc-small" x="118" y="199" textAnchor="middle">messages/en.json</text>
      </g>
    </g>
  )
}

/** A mangle: components go in the top, plain JavaScript with inline styles comes out. */
function Press() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="118" cy="126" rx="124" ry="114" />
      <path className="ink ink-fill" d="M82 8 L150 6 L152 62 L84 64 Z" />
      <path className="ink ink-thin" d="M96 24 C 108 22, 124 26, 138 23 M96 40 C 106 38, 116 42, 128 39" />
      <path className="ink ink-fill" d="M34 56 L52 55 L54 150 L36 151 Z M180 55 L198 54 L200 149 L182 150 Z" />
      <path className="ink ink-fill" d="M52 62 L180 60 C 190 66, 190 90, 181 96 L53 98 C 44 92, 43 68, 52 62 Z" />
      <path className="ink ink-fill" d="M52 104 L180 102 C 190 108, 190 132, 181 138 L53 140 C 44 134, 43 110, 52 104 Z" />
      <path className="ink" d="M199 80 L214 78 L216 46" />
      <circle className="ink ink-fill ink-clay" cx="216" cy="40" r="8" />
      <path className="ink ink-fill" d="M52 148 L182 146 L184 224 L54 227 Z" />
      <text className="sc-label" x="118" y="176" textAnchor="middle">inline styles</text>
      <text className="sc-mono sc-small" x="118" y="204" textAnchor="middle">reset-password</text>
    </g>
  )
}

/** The letter rising out of its envelope, the reset link written into it. */
function Letter() {
  return (
    <g style={pig('clay')}>
      <ellipse className="wash" cx="116" cy="128" rx="130" ry="112" />
      <path className="ink ink-fill" d="M22 108 L116 54 L210 106 L212 220 L24 224 Z" />
      <path className="ink ink-fill" d="M46 14 L184 11 L186 168 L48 171 Z" />
      <path className="ink ink-thin" d="M64 38 C 90 36, 120 40, 150 37 M64 56 C 100 54, 130 58, 166 55" />
      <text className="sc-label" x="116" y="94" textAnchor="middle">reset link</text>
      <path className="ink ink-clay" d="M76 104 C 100 101, 130 108, 158 102" />
      <path className="ink ink-thin" d="M64 126 C 90 124, 120 128, 140 125" />
      <path className="ink ink-fill" d="M22 108 L117 172 L210 106 L212 220 L24 224 Z" />
      <path className="ink ink-thin" d="M24 222 L92 156 M212 218 L142 156" />
      <Name x={117} y={202} width={150}>reset-password</Name>
    </g>
  )
}

/** A log page: written down, going nowhere. */
function Logged() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="44" cy="48" rx="52" ry="44" />
      <path className="ink ink-fill" d="M16 12 L76 10 L78 86 L18 88 Z" />
      <path className="ink ink-thin" d="M30 28 L31 29 M40 28 C 50 27, 58 29, 66 27 M30 44 L31 45 M40 44 C 48 43, 54 45, 62 43 M30 60 L31 61 M40 60 C 50 59, 58 61, 68 59" />
      <path className="ink ink-thin" d="M10 22 L22 21 M10 42 L22 41 M10 62 L22 61" />
    </g>
  )
}

/** A post box: this one really leaves. */
function Posted() {
  return (
    <g style={pig('clay')}>
      <ellipse className="wash" cx="46" cy="50" rx="54" ry="44" />
      <path className="ink ink-fill ink-clay" d="M20 40 C 20 8, 72 6, 74 38 L76 80 L22 82 Z" />
      <path className="ink" d="M34 42 L60 41 M46 82 L47 98 M52 82 L53 97" />
      <path className="ink ink-fill" d="M34 52 L64 50 L65 70 L35 72 Z" />
      <path className="ink ink-thin" d="M35 53 L50 63 L63 51" />
    </g>
  )
}

const TITLE = 'The email, reset-password.tsx with Tailwind classes and its words in messages/en.json, is built by pikku all into JavaScript with inline styles. A call to emailService.send asks for reset-password, with the reset link as its data. In development the email is logged; in production your provider delivers it.'

export function EmailFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <TemplateFiles />, title: 'A React email', lines: ['written once'] },
        { art: <Press />, title: 'Build', lines: ['pikku all turns classes', 'into inline styles'], via: 'pikku all' },
        { art: <Letter />, title: 'Send', lines: ['emailService.send, with', 'the reset link as its data'], via: 'call' },
      ]}
      fork={{
        note: 'then',
        items: [
          { art: <Logged />, label: 'In development', text: 'logged, not sent' },
          { art: <Posted />, label: 'In production', text: 'your provider' },
        ],
      }}
      aside="the same path for every email"
    />
  )
}

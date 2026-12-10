import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* From one exported const to a function that knows the caller. The session is the thing to follow,
   from the middleware the CLI writes to the function that reads it. */

/** Your sheet with the auth export on it, and the database it was given. */
function AuthExport() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="114" cy="126" rx="128" ry="108" />
      <path className="ink ink-fill" d="M30 18 L166 14 L204 50 L206 218 L32 222 Z" />
      <path className="ink ink-thin" d="M166 14 L168 49 L204 50" />
      <text className="sc-mono" x="46" y="72">export const</text>
      <text className="sc-mono" x="46" y="96">auth =</text>
      <text className="sc-mono" x="118" y="130" textAnchor="middle">pikkuBetterAuth</text>
      <path className="ink ink-clay" d="M34 130 C 30 104, 100 106, 160 108 C 214 112, 212 146, 134 149 C 66 153, 24 146, 40 116" />
      <path className="ink ink-thin" d="M48 172 C 66 170, 80 174, 98 171 M48 190 C 60 188, 72 192, 86 189" />
      {/* your database */}
      <path className="ink ink-fill" d="M130 176 C 130 158, 218 156, 218 174 L219 222 C 219 240, 131 242, 131 224 Z" />
      <path className="ink ink-thin" d="M130 176 C 132 192, 216 190, 218 174" />
      <text className="sc-body" x="175" y="214" textAnchor="middle">your users</text>
    </g>
  )
}

/** The three things the CLI writes. */
function Written() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="122" cy="124" rx="126" ry="112" />
      <g transform="rotate(-4 120 48)">
        <path className="ink ink-fill" d="M30 20 L212 22 L210 74 L32 72 Z" />
        <text className="sc-label" x="121" y="43" textAnchor="middle">/api/auth routes</text>
        <text className="sc-mono sc-small" x="121" y="63" textAnchor="middle">GET · POST</text>
      </g>
      <g transform="rotate(3 120 122)">
        <path className="ink ink-fill" d="M30 88 L212 90 L210 156 L32 154 Z" />
        <Name x={121} y={118} width={86}>session</Name>
        <text className="sc-label" x="121" y="144" textAnchor="middle">middleware</text>
      </g>
      <g transform="rotate(-2 120 196)">
        <path className="ink ink-fill" d="M30 170 L212 172 L210 224 L32 222 Z" />
        <text className="sc-mono sc-small" x="121" y="193" textAnchor="middle">BETTER_AUTH_SECRET</text>
        <text className="sc-body" x="121" y="213" textAnchor="middle">declared for you</text>
      </g>
    </g>
  )
}

/** A sign-in form being submitted, and the cookie that turns into a session. */
function SignIn() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="118" cy="118" rx="130" ry="112" />
      <path className="ink ink-fill" d="M28 12 L196 9 L198 166 L30 169 Z" />
      <path className="ink" d="M28 36 L197 33 M42 23 L43 24 M54 23 L55 24 M66 22 L67 23" />
      <path className="ink ink-thin" d="M46 48 L178 46 L179 72 L47 74 Z M46 84 L178 82 L179 108 L47 110 Z" />
      <text className="sc-mono sc-small" x="56" y="66">ada@shop.dev</text>
      <text className="sc-mono sc-small" x="56" y="101">••••••••</text>
      <path className="sc-button" d="M58 122 L162 119 L164 154 L60 157 Z" />
      <text className="sc-button-text" x="111" y="144" textAnchor="middle">Sign in</text>
      <path className="ink ink-fill" d="M150 142 L153 176 L162 167 L169 181 L178 177 L171 163 L184 162 Z" />
      {/* the cookie */}
      <path className="ink ink-fill" d="M188 177 C 206 174, 222 190, 218 207 C 224 226, 202 240, 187 232 C 168 236, 156 218, 163 203 C 158 188, 172 176, 188 177 Z" />
      <path className="ink ink-thin" d="M178 195 L180 197 M200 192 L202 193 M194 210 L196 212 M176 217 L178 218 M205 218 L206 220" />
      <path className="ink ink-clay" d="M154 210 C 146 214, 138 215, 130 213 M139 205 L128 213 L140 221" />
      <Name x={78} y={218} width={86}>session</Name>
    </g>
  )
}

/** Your function, with the caller's pass clipped to it. */
function Knows() {
  return (
    <g style={pig('rose')}>
      <ellipse className="wash" cx="122" cy="124" rx="128" ry="110" />
      <path className="ink ink-fill" d="M22 16 L178 12 L182 216 L26 220 Z" />
      <path className="ink ink-thin" d="M42 44 C 70 42, 110 46, 150 43 M42 62 C 60 60, 90 64, 118 61 M42 184 C 70 182, 100 186, 130 183 M42 200 C 56 198, 70 202, 88 199" />
      <g transform="rotate(5 142 122)">
        <path className="ink ink-fill" d="M70 76 L214 74 L216 168 L72 170 Z" />
        <path className="ink ink-fill ink-thin" d="M126 66 L158 65 L159 84 L127 85 Z" />
        <Name x={142} y={110} width={86}>session</Name>
        <text className="sc-mono" x="86" y="146">userId</text>
        <circle className="ink ink-clay" cx="188" cy="141" r="16" />
        <path className="ink ink-clay" d="M180 141 L186 147 L197 134" />
      </g>
    </g>
  )
}

const TITLE = 'You export one const with pikkuBetterAuth, using your own database. The CLI reads it and writes the /api/auth routes, the session middleware and the secret declaration. When a signed-in request arrives, its cookie becomes a session. That session, with the user id, is what your function reads; a call with none gets a 401.'

export function AuthFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <AuthExport />, title: 'pikkuBetterAuth', lines: ['one exported const;', 'your users, your database'] },
        { art: <Written />, title: 'The CLI writes', lines: ['routes, middleware and the', 'secret’s declaration'], via: 'read by' },
        { art: <SignIn />, title: 'A signed-in request', lines: ['its cookie becomes', 'a session'], via: 'serves' },
        { art: <Knows />, title: 'Your function', lines: ['knows who is calling;', 'with no session, a 401'], via: 'gives' },
      ]}
    />
  )
}

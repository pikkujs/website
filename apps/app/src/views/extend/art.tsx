import React from 'react'

/* Hero drawings for the addon pages, 480 × 400, in the same ink as every other feature hero. */

/** A crate marked stripe being lowered into a slot in the app, its functions already wearing the namespace. */
export function CrateArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="crateT">
      <title id="crateT">A crate labelled @pikku/addon-stripe is lowered on a rope into an open slot in a board marked your app. Tags on the crate read stripe:paymentIntentCreate and stripe:refundCreate.</title>
      <ellipse className="wash" cx="240" cy="210" rx="214" ry="140" />
      <path className="ink" d="M60 34 C 160 30, 320 36, 430 32" />
      <circle className="ink ink-fill" cx="250" cy="44" r="12" />
      <path className="ink" d="M250 56 L251 112 M262 46 C 300 60, 340 70, 372 88" />
      <g transform="rotate(-3 250 150)">
        <path className="ink ink-fill" d="M146 112 L356 110 L358 200 L148 202 Z" />
        <path className="ink ink-thin" d="M148 136 L356 134 M148 176 L357 174" />
        <path className="ink ink-clay" d="M154 116 L352 198 M352 114 L156 200" />
        <path className="ink ink-fill" d="M160 140 L342 138 L343 170 L161 172 Z" />
        <text className="mono" x="251" y="160" textAnchor="middle">@pikku/addon-stripe</text>
      </g>
      <path className="ink ink-thin" d="M150 188 C 130 198, 112 206, 100 214 M356 184 C 370 192, 384 200, 396 206" />
      <text className="hand" x="88" y="236" textAnchor="middle">stripe:paymentIntentCreate</text>
      <text className="hand" x="398" y="228" textAnchor="middle">stripe:refundCreate</text>
      <path className="ink ink-fill" d="M30 260 L450 256 L452 360 L32 364 Z" />
      <path className="ink ink-dash ink-clay" d="M176 258 L180 300 L322 298 L324 257" />
      <path className="ink ink-thin" d="M60 290 L140 289 M60 316 L150 315 M60 342 L120 341 M350 290 L420 289 M350 316 L430 315" />
      <text className="hand" x="250" y="340" textAnchor="middle">your app</text>
      <path className="ink ink-thin ink-clay" d="M250 210 L251 246 M243 238 L251 248 L258 238" />
    </svg>
  )
}

/** A plug on a cable from a card marked stripe, going into a socket in the app. */
export function PlugArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="plugT">
      <title id="plugT">A card marked Stripe trails a cable to a plug. The plug is about to go into a socket on a board marked your shop, next to a second socket labelled sendgrid.</title>
      <ellipse className="wash" cx="240" cy="200" rx="220" ry="150" />
      {/* the service */}
      <path className="ink ink-fill" d="M40 56 L196 50 L198 140 L42 146 Z" />
      <path className="ink" d="M42 74 L197 68" />
      <text className="mono" x="120" y="114" textAnchor="middle">api.stripe.com</text>
      {/* the cable and plug */}
      <path className="ink" d="M196 100 C 270 96, 250 186, 300 196" />
      <path className="ink ink-fill" d="M300 178 L344 176 L346 216 L302 218 Z" />
      <path className="ink ink-clay" d="M346 186 L366 186 M346 206 L366 206" />
      {/* the board with sockets */}
      <path className="ink ink-fill" d="M380 120 L452 118 L456 330 L384 334 Z" />
      <path className="ink ink-fill" d="M396 176 L438 175 L439 218 L397 219 Z" />
      <path className="ink ink-thin" d="M408 190 L408 196 M426 190 L426 196" />
      <path className="ink ink-fill" d="M396 256 L438 255 L439 298 L397 299 Z" />
      <path className="ink ink-thin" d="M408 270 L408 276 M426 270 L426 276" />
      <text className="hand" x="418" y="110" textAnchor="middle">your shop</text>
      <text className="hand" x="320" y="290" textAnchor="middle">sendgrid, next</text>
      <text className="hand" x="120" y="186" textAnchor="middle">no client to write</text>
    </svg>
  )
}

/** A slice cut out of one board and slotted into two others. */
export function SliceArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="sliceT">
      <title id="sliceT">A section marked invoicing is cut out of a board labelled the shop, along a dashed line. Copies of the same section slot into the shop and into a second board labelled the next app.</title>
      <ellipse className="wash" cx="240" cy="200" rx="220" ry="150" />
      {/* the shop, with a gap where invoicing was */}
      <path className="ink ink-fill" d="M30 60 L210 56 L212 340 L32 344 Z" />
      <path className="ink ink-dash ink-clay" d="M48 200 L194 197 L195 270 L49 273 Z" />
      <path className="ink ink-thin" d="M52 96 L170 94 M52 126 L150 124 M52 156 L180 154 M52 306 L160 304" />
      <text className="hand" x="120" y="48" textAnchor="middle">the shop</text>
      {/* the piece, lifted out */}
      <g transform="rotate(-4 330 160)">
        <path className="ink ink-fill ink-clay" d="M256 126 L404 122 L405 194 L257 198 Z" />
        <text className="mono" x="330" y="166" textAnchor="middle">addon-invoicing</text>
      </g>
      <path className="ink ink-thin ink-clay" d="M200 230 C 230 220, 236 196, 254 186 M244 180 L256 185 L248 196" />
      {/* the next app */}
      <path className="ink ink-fill" d="M270 236 L450 232 L452 360 L272 364 Z" />
      <path className="ink ink-dash" d="M288 260 L434 257 L435 320 L289 323 Z" />
      <path className="ink ink-thin ink-clay" d="M330 204 L331 248 M323 240 L331 250 L338 240" />
      <text className="hand" x="360" y="350" textAnchor="middle">the next app</text>
    </svg>
  )
}

/** A gate with a keeper's list, and past it a room with an open window: the gate is real, the room is not sealed. */
export function GateArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="gateT">
      <title id="gateT">A gate in a fence, with a ticked list pinned to it, is labelled the gate is yours. Behind it is a room marked addon whose window stands open, labelled not a sandbox.</title>
      <ellipse className="wash" cx="240" cy="210" rx="220" ry="150" />
      {/* the fence and gate */}
      <path className="ink" d="M20 300 L460 296" />
      <path className="ink ink-thin" d="M40 300 L40 220 M70 300 L70 220 M100 300 L100 220 M380 296 L380 216 M410 296 L410 216 M440 296 L440 216" />
      <path className="ink ink-thin" d="M30 236 L120 235 M370 232 L456 231" />
      <path className="ink ink-fill" d="M126 300 L126 196 L364 192 L364 296" />
      {/* the list on the gate */}
      <path className="ink ink-fill" d="M150 214 L232 212 L233 276 L151 278 Z" />
      <path className="ink ink-clay" d="M160 234 L166 240 L176 228 M160 258 L166 264 L176 252" />
      <path className="ink ink-thin" d="M184 236 L222 235 M184 260 L218 259" />
      <path className="ink" d="M245 196 L246 296 M234 246 L238 246 M252 246 L256 246" />
      {/* the room behind */}
      <path className="ink ink-fill" d="M262 60 L430 56 L432 180 L264 184 Z" />
      <path className="ink ink-dash ink-clay" d="M380 80 L416 79 L417 120 L381 121 Z" />
      <path className="ink ink-thin" d="M380 80 L366 70" />
      <text className="mono" x="320" y="104" textAnchor="middle">addon</text>
      <path className="ink ink-thin" d="M284 132 L350 131 M284 152 L336 151" />
      <text className="hand" x="404" y="150" textAnchor="middle">window open</text>
      <text className="hand" x="190" y="340" textAnchor="middle">the gate is yours</text>
      <text className="hand" x="350" y="340" textAnchor="middle">not a sandbox</text>
    </svg>
  )
}

/** Two buildings, far apart, joined by a single wire carrying a sealed note. */
export function FarArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="farT">
      <title id="farT">Two buildings stand apart, one marked the shop and one marked the CRM. A wire runs between them carrying a note marked token. Only one window of the CRM building is lit, labelled contactGet.</title>
      <ellipse className="wash" cx="240" cy="210" rx="220" ry="150" />
      <path className="ink" d="M20 330 L460 326" />
      {/* the shop */}
      <path className="ink ink-fill" d="M40 330 L40 170 L100 130 L160 170 L160 330" />
      <path className="ink ink-thin" d="M66 200 L92 199 L93 228 L67 229 Z M108 200 L134 199 L135 228 L109 229 Z M84 330 L84 280 L116 279 L116 330" />
      <text className="hand" x="100" y="120" textAnchor="middle">the shop</text>
      {/* the CRM */}
      <path className="ink ink-fill" d="M320 330 L320 110 L440 106 L440 330" />
      {[140, 190, 240].map((y) => (
        <path key={y} className="ink ink-thin" d={`M340 ${y} L370 ${y - 1} L371 ${y + 28} L341 ${y + 29} Z M392 ${y - 1} L422 ${y - 2} L423 ${y + 27} L393 ${y + 28} Z`} />
      ))}
      <path className="ink ink-clay ink-fill" d="M341 190 L370 189 L371 217 L342 218 Z" />
      <text className="hand" x="380" y="96" textAnchor="middle">the CRM</text>
      <text className="hand" x="276" y="244" textAnchor="middle">contactGet</text>
      <path className="ink ink-thin ink-clay" d="M312 232 C 324 226, 332 218, 338 208" />
      {/* the wire and the note */}
      <path className="ink" d="M160 190 C 220 240, 270 160, 320 176" />
      <path className="ink ink-fill" d="M214 186 L262 184 L263 214 L215 216 Z" />
      <path className="ink ink-clay" d="M216 188 L239 202 L261 186" />
      <text className="hand" x="236" y="168" textAnchor="middle">token</text>
    </svg>
  )
}

import React from 'react'
import { Name, pig } from './Scene'

/* The objects the how-it-works scenes are drawn with. Station art fills a 240 × 240 box; the small
   pictures at the bottom are for a fork (90 × 100). Text inside is written to fit: about 17 characters
   of mono, or 24 of body text, across a sheet. */

type Pigment = 'clay' | 'moss' | 'ochre' | 'slate' | 'rose'

/** One line of writing on a drawing. `kind` picks the voice. */
export type Line = { y: number; text: string; kind?: 'mono' | 'small' | 'label' | 'body' | 'note'; x?: number }

const CLASS = { mono: 'sc-mono', small: 'sc-mono sc-small', label: 'sc-label', body: 'sc-body', note: 'sc-note' }

function Lines({ lines = [] }: { lines?: Line[] }) {
  return (
    <>
      {lines.map((l) => (
        <text key={`${l.y}-${l.text}`} className={CLASS[l.kind ?? 'mono']} x={l.x ?? 120} y={l.y} textAnchor="middle">{l.text}</text>
      ))}
    </>
  )
}

/** The thing being followed, marked. */
export type Mark = { y: number; text: string; width?: number; x?: number }

function Marked({ mark }: { mark?: Mark }) {
  return mark ? <Name x={mark.x ?? 120} y={mark.y} width={mark.width}>{mark.text}</Name> : null
}

type Drawn = { tone: Pigment; mark?: Mark; lines?: Line[]; children?: React.ReactNode }

function Station({ tone, mark, lines, children, paper }: Drawn & { paper: React.ReactNode }) {
  return (
    <g style={pig(tone)}>
      <ellipse className="wash" cx="120" cy="124" rx="130" ry="112" />
      {paper}
      <Marked mark={mark} />
      <Lines lines={lines} />
      {children}
    </g>
  )
}

/** A sheet of paper with a folded corner: a function, a file, a slip. */
export function Sheet(p: Drawn) {
  return (
    <Station {...p} paper={
      <>
        <path className="ink ink-fill" d="M22 16 L182 12 L218 46 L220 226 L24 230 Z" />
        <path className="ink ink-thin" d="M182 12 L184 45 L218 46" />
      </>
    } />
  )
}

/** A browser window. */
export function Window(p: Drawn) {
  return (
    <Station {...p} paper={
      <>
        <path className="ink ink-fill" d="M14 26 L226 22 L228 224 L16 228 Z" />
        <path className="ink" d="M14 54 L227 50 M30 40 L31 41 M44 40 L45 41 M58 39 L59 40" />
      </>
    } />
  )
}

/** A dark-barred terminal, drawn. */
export function Console(p: Drawn) {
  return (
    <Station {...p} paper={
      <>
        <path className="ink ink-fill" d="M12 34 L228 30 L230 214 L14 218 Z" />
        <path className="ink" d="M12 60 L229 56" />
        <path className="ink ink-clay" d="M28 76 L40 84 L28 92" />
      </>
    } />
  )
}

/** A cabinet with a drawer at the bottom: something that keeps things. */
export function Cabinet(p: Drawn) {
  return (
    <Station {...p} paper={
      <>
        <path className="ink ink-fill" d="M22 24 L216 20 L218 222 L24 226 Z" />
        <path className="ink" d="M36 226 L35 238 M204 224 L205 236" />
        <path className="ink ink-thin" d="M36 168 L204 165 L205 210 L37 213 Z M102 189 L138 188" />
      </>
    } />
  )
}

/** An envelope: something on its way. */
export function Envelope(p: Drawn) {
  return (
    <Station {...p} paper={
      <>
        <path className="ink ink-fill" d="M12 56 L228 50 L230 200 L14 206 Z" />
        <path className="ink" d="M14 58 L121 124 L226 52" />
        <path className="ink ink-clay ink-fill" d="M190 62 L216 61 L217 90 L191 91 Z" />
      </>
    } />
  )
}

/** A speech bubble: somebody saying something. */
export function Bubble(p: Drawn) {
  return (
    <Station {...p} paper={
      <path className="ink ink-fill" d="M26 36 C 90 26, 168 28, 214 40 C 232 74, 234 138, 216 170 C 170 182, 130 184, 96 180 L 54 218 L 62 176 C 40 172, 26 168, 22 160 C 8 124, 10 72, 26 36 Z" />
    } />
  )
}

/** A clock face, hands at six. */
export function Clock(p: Drawn) {
  return (
    <Station {...p} paper={
      <>
        <circle className="ink ink-fill" cx="120" cy="106" r="88" />
        <path className="ink" d="M120 28 L120 40 M120 172 L121 184 M42 106 L54 106 M186 106 L198 105" />
        <path className="ink ink-clay" d="M120 106 L121 160 M120 106 L119 52" />
        <path className="ink ink-thin" d="M64 184 L48 208 M176 184 L192 208" />
      </>
    } />
  )
}

/** A file cut open with what is packed inside it, a row each. */
export function Parcel({ tone, mark, rows }: { tone: Pigment; mark?: Mark; rows: string[] }) {
  return (
    <g style={pig(tone)}>
      <ellipse className="wash" cx="120" cy="124" rx="130" ry="112" />
      <path className="ink ink-fill ink-clay" d="M22 14 L182 10 L218 44 L220 228 L24 232 Z" />
      <path className="ink ink-clay ink-thin" d="M182 10 L184 43 L218 44" />
      <Marked mark={mark} />
      {rows.map((row, i) => {
        const y = 68 + i * (152 / rows.length)
        const h = 152 / rows.length - 10
        return (
          <g key={row}>
            <path className="ink ink-thin ink-fill" d={`M40 ${y} L202 ${y - 2} L203 ${y + h} L41 ${y + h + 2} Z`} />
            <text className="sc-body" x="121" y={y + h / 2 + 5} textAnchor="middle">{row}</text>
          </g>
        )
      })}
    </g>
  )
}

/** A stack of slips, fanned: several of the same sort of thing. */
export function Slips({ tone, rows }: { tone: Pigment; rows: { label: string; hint?: string; marked?: boolean }[] }) {
  const h = 192 / rows.length
  return (
    <g style={pig(tone)}>
      <ellipse className="wash" cx="122" cy="124" rx="128" ry="112" />
      {rows.map((r, i) => {
        const y = 24 + i * (h + 6)
        const tilt = [-3, 2, -1, 2][i % 4]
        return (
          <g key={r.label} transform={`rotate(${tilt} 120 ${y + h / 2})`}>
            <path className={`ink ink-fill${r.marked ? ' ink-clay' : ''}`} d={`M24 ${y} L216 ${y + 2} L214 ${y + h} L26 ${y + h - 2} Z`} />
            <text className="sc-mono" x="120" y={y + h / 2 + (r.hint ? -3 : 6)} textAnchor="middle">{r.label}</text>
            {r.hint && <text className="sc-mono sc-small" x="120" y={y + h / 2 + 17} textAnchor="middle">{r.hint}</text>}
          </g>
        )
      })}
    </g>
  )
}

/** A button being pressed, for the foot of a window. */
export function Press({ label, y = 146 }: { label: string; y?: number }) {
  return (
    <g>
      <path className="sc-button" d={`M58 ${y} L184 ${y - 4} L186 ${y + 40} L60 ${y + 44} Z`} />
      <text className="sc-button-text" x="122" y={y + 26} textAnchor="middle">{label}</text>
      <path className="ink ink-clay" d={`M190 ${y - 10} L202 ${y - 22} M196 ${y + 6} L214 ${y + 2} M176 ${y - 16} L178 ${y - 32}`} />
      <path className="ink ink-fill" d={`M166 ${y + 30} L170 ${y + 68} L180 ${y + 58} L188 ${y + 74} L198 ${y + 69} L190 ${y + 54} L204 ${y + 52} Z`} />
    </g>
  )
}

/* ---- the small pictures at the end of a fork ---- */

function Small({ tone, children }: { tone: Pigment; children: React.ReactNode }) {
  return (
    <g style={pig(tone)}>
      <ellipse className="wash" cx="44" cy="50" rx="52" ry="44" />
      {children}
    </g>
  )
}

export const Tick = ({ tone = 'moss' }: { tone?: Pigment }) => (
  <Small tone={tone}>
    <circle className="ink ink-fill" cx="46" cy="50" r="31" />
    <path className="ink ink-clay" d="M31 50 L42 62 L63 36" />
  </Small>
)

export const Cross = ({ tone = 'rose' }: { tone?: Pigment }) => (
  <Small tone={tone}>
    <circle className="ink ink-fill" cx="46" cy="50" r="31" />
    <path className="ink ink-clay" d="M34 38 L58 62 M58 38 L34 62" />
  </Small>
)

export const Again = ({ tone = 'ochre' }: { tone?: Pigment }) => (
  <Small tone={tone}>
    <circle className="ink ink-fill" cx="46" cy="50" r="31" />
    <path className="ink ink-clay" d="M62 40 C 52 26, 28 32, 28 50 C 28 68, 52 74, 63 60 M62 26 L63 41 L49 42" />
  </Small>
)

export const Hold = ({ tone = 'slate' }: { tone?: Pigment }) => (
  <Small tone={tone}>
    <circle className="ink ink-fill" cx="46" cy="50" r="31" />
    <path className="ink ink-clay" d="M38 38 L38 62 M54 38 L54 62" />
  </Small>
)

export const MiniWindow = ({ tone = 'slate' }: { tone?: Pigment }) => (
  <Small tone={tone}>
    <path className="ink ink-fill" d="M8 20 L84 18 L86 80 L10 82 Z" />
    <path className="ink ink-thin" d="M8 34 L85 32 M18 26 L19 27 M27 26 L28 27 M22 50 L68 49 M22 64 L54 63" />
  </Small>
)

export const MiniPhone = ({ tone = 'rose' }: { tone?: Pigment }) => (
  <Small tone={tone}>
    <path className="ink ink-fill" d="M28 12 L64 11 L65 88 L29 89 Z" />
    <path className="ink ink-thin" d="M40 20 L52 19 M41 80 L51 80 M36 38 L56 37 M36 50 L52 49" />
  </Small>
)

export const MiniServer = ({ tone = 'ochre' }: { tone?: Pigment }) => (
  <Small tone={tone}>
    <path className="ink ink-fill" d="M14 20 L78 18 L79 44 L15 46 Z M14 54 L78 52 L79 78 L15 80 Z" />
    <path className="ink ink-clay" d="M24 32 L26 32 M24 66 L26 66" />
    <path className="ink ink-thin" d="M40 32 L66 31 M40 66 L66 65" />
  </Small>
)

export const MiniMail = ({ tone = 'clay' }: { tone?: Pigment }) => (
  <Small tone={tone}>
    <path className="ink ink-fill" d="M10 26 L82 24 L83 74 L11 76 Z" />
    <path className="ink ink-thin" d="M11 28 L46 52 L81 26" />
  </Small>
)

export const MiniQueue = ({ tone = 'rose' }: { tone?: Pigment }) => (
  <Small tone={tone}>
    <path className="ink" d="M10 40 L84 39 M10 64 L84 65" />
    <path className="ink ink-thin ink-fill" d="M18 43 L34 43 L34 61 L18 61 Z M40 43 L56 43 L56 61 L40 61 Z M62 43 L78 43 L78 61 L62 61 Z" />
  </Small>
)

export const MiniClock = ({ tone = 'moss' }: { tone?: Pigment }) => (
  <Small tone={tone}>
    <circle className="ink ink-fill" cx="46" cy="50" r="31" />
    <path className="ink ink-clay" d="M46 31 L46 50 L60 57" />
  </Small>
)

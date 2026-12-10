import React from 'react'
import './story.css'
import './scene.css'

/* A how-it-works figure drawn as one scene: a few stations joined by a thread, optionally ending in a
   fork. The page supplies the drawings; this places them left to right on a wide screen and top to
   bottom on a narrow one.

   Drawing rules: a station's art lives in a 240 × 240 box (captions are added below it), a fork item's
   picture in a 90 × 100 box. Use the .ink / .ink-fill / .ink-thin / .ink-clay strokes and a .wash
   ellipse tinted with `pig()`. Text inside art uses .sc-label, .sc-body, .sc-mono (add .sc-small),
   or <Name>. */

export type Station = {
  art: React.ReactNode
  title: string
  /** Up to two short lines under the title, about 30 characters each. */
  lines?: string[]
  /** Written by the hand on the thread leading into this station. Keep to about 10 characters. */
  via?: string
}

export type ForkItem = { art: React.ReactNode; label: string; text: string }

export type SceneProps = {
  /** The whole figure in words, for screen readers. */
  describe: string
  /** Two to four stations; three when there is a fork. */
  stations: Station[]
  /** The ending that splits: two or three outcomes. */
  fork?: { note?: string; items: ForkItem[] }
  /** A closing aside in the hand, under the fork or under the scene. */
  aside?: string
}

export const pig = (name: string) => ({ ['--pig' as string]: `var(--color-${name})` }) as React.CSSProperties

/** The thing being followed, with a marker stroke behind it. `width` fits the default eleven letters. */
export function Name({ x, y, children, width = 118 }: { x: number; y: number; children: React.ReactNode; width?: number }) {
  const h = width / 2
  return (
    <g>
      <path className="sc-mark" d={`M${x - h} ${y - 12} L${x + h + 1} ${y - 15} L${x + h - 2} ${y + 6} L${x - h - 1} ${y + 7} Z`} />
      <text className="sc-name" x={x} y={y} textAnchor="middle">{children}</text>
    </g>
  )
}

function Caption({ title, lines = [] }: Station) {
  return (
    <g>
      <text className="sc-title" x="120" y="272" textAnchor="middle">{title}</text>
      {lines.map((l, i) => (
        <text key={l} className="sc-body" x="120" y={298 + i * 21} textAnchor="middle">{l}</text>
      ))}
    </g>
  )
}

function ForkRow({ item }: { item: ForkItem }) {
  return (
    <g>
      {item.art}
      <text className="sc-label" x="100" y="46">{item.label}</text>
      <text className="sc-body" x="100" y="68">{item.text}</text>
    </g>
  )
}

const STEP = 300
const ROW = 398

/** An arrow with a little wander in it, pointing right from x. */
const across = (x: number, i: number) => {
  const d = i % 2 ? -14 : 14
  return `M${x} 166 C ${x + 28} ${166 - d}, ${x + 62} ${166 + d}, ${x + 96} 164 M${x + 84} 155 L${x + 98} 164 L${x + 85} 173`
}
const down = (y: number, i: number) => {
  const d = i % 2 ? 14 : -14
  return `M160 ${y} C ${160 + d} ${y + 16}, ${160 - d} ${y + 30}, 160 ${y + 54} M151 ${y + 42} L160 ${y + 56} L170 ${y + 43}`
}

export function Scene({ describe, stations, fork, aside }: SceneProps) {
  const n = stations.length
  const items = fork?.items ?? []
  const wideW = (n - 1) * STEP + 240 + (fork ? 320 : 0)
  const wideH = !fork && aside ? 414 : 420
  const forkX = (n - 1) * STEP + 320
  const forkYs = items.length === 2 ? [78, 198] : [18, 138, 258]
  const narrowForkY = n * ROW
  const narrowH = (fork ? narrowForkY + items.length * 106 : n * ROW - 52) + (aside ? 40 : 0)

  return (
    <figure className="sc">
      <svg className="sc-wide" viewBox={`0 0 ${wideW} ${wideH}`} role="img" aria-label={describe}>
        {stations.map((s, i) => (
          <g key={s.title} transform={`translate(${i * STEP} 40)`}>
            {s.art}
            <Caption {...s} />
          </g>
        ))}
        {stations.slice(1).map((s, i) => (
          <g key={s.title}>
            <path className="sc-thread" d={across(i * STEP + 214, i)} />
            {s.via && <text className="sc-note" x={i * STEP + 268} y="140" textAnchor="middle">{s.via}</text>}
          </g>
        ))}
        {fork && (
          <g>
            {items.map((item, i) => {
              const y = forkYs[i] + 52
              const from = (n - 1) * STEP + 234
              const flat = Math.abs(y - 190) < 30
              return (
                <path
                  key={item.label}
                  className="sc-thread"
                  d={`M${from} ${flat ? 170 : y < 190 ? 168 : 174} C ${from + (flat ? 28 : 46)} ${flat ? 166 : 170}, ${from + (flat ? 50 : 28)} ${y}, ${from + 78} ${y} M${from + 66} ${y - 9} L${from + 80} ${y} L${from + 67} ${y + 9}`}
                />
              )
            })}
            {fork.note && <text className="sc-note" x={(n - 1) * STEP + 268} y={items.length === 2 ? 90 : 30} textAnchor="middle">{fork.note}</text>}
            {items.map((item, i) => (
              <g key={item.label} transform={`translate(${forkX} ${forkYs[i]})`}>
                <ForkRow item={item} />
              </g>
            ))}
          </g>
        )}
        {aside && <text className="sc-note sc-aside" x={fork ? forkX + 112 : wideW / 2} y={fork ? 404 : 406} textAnchor="middle">{aside}</text>}
      </svg>

      <svg className="sc-narrow" viewBox={`0 0 320 ${narrowH}`} role="img" aria-label={describe}>
        {stations.map((s, i) => (
          <g key={s.title}>
            {i > 0 && (
              <>
                <path className="sc-thread" d={down(i * ROW - 58, i)} />
                {s.via && <text className="sc-note" x="238" y={i * ROW - 24} textAnchor="middle">{s.via}</text>}
              </>
            )}
            <g transform={`translate(40 ${i * ROW})`}>
              {s.art}
              <Caption {...s} />
            </g>
          </g>
        ))}
        {fork && (
          <g>
            <path className="sc-thread" d={down(narrowForkY - 58, n)} />
            {fork.note && <text className="sc-note" x="240" y={narrowForkY - 26} textAnchor="middle">{fork.note}</text>}
            {items.map((item, i) => (
              <g key={item.label} transform={`translate(40 ${narrowForkY + i * 106})`}>
                <ForkRow item={item} />
              </g>
            ))}
          </g>
        )}
        {aside && <text className="sc-note sc-aside" x="160" y={narrowH - 10} textAnchor="middle">{aside}</text>}
      </svg>
    </figure>
  )
}

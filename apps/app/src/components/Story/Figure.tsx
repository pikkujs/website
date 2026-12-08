import React from 'react'
import { Pk } from '@pikku/theme-brand'
import './story.css'

/* How-it-works figures, built from boxes rather than one big SVG so the labels stay readable on a phone. */

export type FlowStage = {
  title: string
  /** Short lines under the title, in plain words or as values (`mono`). */
  lines?: string[]
  mono?: boolean
  /** Small chips, for a stage that holds several things. */
  chips?: string[]
  /** The function itself: drawn heavier, with the chameleon. */
  main?: boolean
  /** Written on the arrow leading into this stage. */
  via?: string
}

/** A left-to-right chain of stages that turns into a top-to-bottom one on a phone. */
export function Flow({ stages, title, note, mascot = true }: { stages: FlowStage[]; title: string; note?: string; mascot?: boolean }) {
  return (
    <figure className="sh-figure">
      <ol className="sh-flow" aria-label={title}>
        {stages.map((s, i) => (
          <li key={s.title} className={`sh-flow-step${s.main ? ' is-main' : ''}`}>
            {i > 0 && (
              <span className="sh-flow-arrow" aria-hidden={!s.via}>
                {s.via && <span className="note">{s.via}</span>}
              </span>
            )}
            <div className="sh-flow-box">
              {mascot && s.main && <Pk size={40} color="var(--color-clay)" />}
              <strong className={s.main ? 'display' : undefined}>{s.title}</strong>
              {s.lines?.map((l) => (s.mono ? <code key={l}>{l}</code> : <span key={l}>{l}</span>))}
              {s.chips && (
                <ul className="sh-chips">
                  {s.chips.map((c) => <li key={c}>{c}</li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
      {note && <figcaption className="note">{note}</figcaption>}
    </figure>
  )
}

export type Ring = { title: string; text: string; tag?: string }

/** Rings inside rings, outermost first, with the function at the centre. */
export function Nest({ rings, centre, title, note, mascot = true }: { rings: Ring[]; centre: string; title: string; note?: string; mascot?: boolean }) {
  const draw = (i: number): React.ReactNode => {
    if (i === rings.length) {
      return (
        <div className="sh-nest-core">
          {mascot && <Pk size={44} color="var(--color-clay)" />}
          <strong className="display">{centre}</strong>
        </div>
      )
    }
    const r = rings[i]
    return (
      <div className={`sh-nest-ring${i % 2 ? ' is-odd' : ''}`}>
        <div className="sh-nest-label">
          <strong>{r.title}</strong>
          {r.tag && <span className="sh-nest-tag">{r.tag}</span>}
          <span>{r.text}</span>
        </div>
        {draw(i + 1)}
      </div>
    )
  }
  return (
    <figure className="sh-figure" aria-label={title}>
      {draw(0)}
      {note && <figcaption className="note">{note}</figcaption>}
    </figure>
  )
}

/** A figure section: heading, lede and the figure, on the shaded band. */
export function HowItWorks({ id = 'how-it-works', title, lede, note, alt = true, children }: {
  id?: string
  /** The shaded band. Turn it off when the section above is already shaded. */
  alt?: boolean
  title: React.ReactNode
  lede: React.ReactNode
  note?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={`sh-band${alt ? ' sh-alt' : ''}`} aria-labelledby={`h-${id}`}>
      <div className="sh-wrap">
        <div className="sh-head">
          <div className="sh-head-words">
            <h2 id={`h-${id}`} className="display sh-h2">{title}</h2>
            <p className="sh-lede">{lede}</p>
          </div>
          {note && <p className="note sh-margin" aria-hidden="true">{note}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

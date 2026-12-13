import React from 'react'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/site/Link'
import './story.css'

export type Beat = {
  id: string
  /** A sentence that carries the story on. */
  title: string
  /** One or two plain sentences. The detail belongs on the page it links to. */
  text: string
  /** A small drawing, from the same kit as the tiles. */
  art?: React.FC
  /** Where the click goes, and what the link says. */
  to: string
  cta: string
}

/** Short story beats: one idea each, a small drawing and an obvious way through to the full page. One or two per band. */
export function Beats({ beats, alt }: { beats: Beat[]; alt?: boolean }) {
  return (
    <section className={`sh-beats${alt ? ' sh-alt' : ''}`} aria-label={beats.map((b) => b.title).join(' ')}>
      <div className="sh-wrap sh-beats-row">
        {beats.map((b) => (
          <article key={b.id} id={b.id} className="sh-beat" aria-labelledby={`h-${b.id}`}>
            {b.art && <div className="sh-beat-art"><b.art /></div>}
            <div className="sh-beat-words">
              <h2 id={`h-${b.id}`} className="display">{b.title}</h2>
              <p>{b.text}</p>
              <Link to={b.to} className="sh-beat-link">
                {b.cta}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

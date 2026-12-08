import React from 'react'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/site/Link'
import './story.css'

export type Limit = { text: string; to?: string }

/** "Where it stops, plainly": the known limits, in plain sentences, each with an optional link to the detail. */
export function Limits({ title = 'Where it stops, plainly.', items, more, id, level = 'h3' }: {
  title?: string
  /** The heading's id, for aria-labelledby on the surrounding section. */
  id?: string
  /** h2 when the block is a section of its own, h3 inside another section. */
  level?: 'h2' | 'h3'
  items: Limit[]
  /** A link to the full list, such as /docs/philosophy/limitations. */
  more?: { to: string; label: string }
}) {
  return (
    <div className="sh-limits">
      {React.createElement(level, { id, className: 'display' }, title)}
      <ul>
        {items.map((l) => (
          <li key={l.text}>
            {l.text}
            {l.to && <> <Link to={l.to}>Details</Link></>}
          </li>
        ))}
      </ul>
      {more && <p><Link to={more.to}>{more.label} <ArrowRight size={16} aria-hidden="true" /></Link></p>}
    </div>
  )
}

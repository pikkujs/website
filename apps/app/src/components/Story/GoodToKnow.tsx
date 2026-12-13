import React from 'react'
import { ChevronDown } from 'lucide-react'
import Link from '@/components/site/Link'
import './goodtoknow.css'

export type Gotcha = { text: React.ReactNode; to?: string }

/**
 * The limits and gotchas of a feature, folded away at the foot of its page. A native <details>, so it opens with
 * the keyboard and in a find-in-page search without any script.
 */
export function GoodToKnow({ items, id = 'good-to-know' }: { items: Gotcha[]; id?: string }) {
  return (
    <section id={id} className="sh-band gtk-band" aria-label="Good to know">
      <div className="sh-wrap">
        <details className="gtk">
          <summary>
            <span className="display gtk-title">Good to know</span>
            <span className="gtk-count">{items.length} limits and gotchas</span>
            <ChevronDown className="gtk-chev" size={22} aria-hidden="true" />
          </summary>
          <ul>
            {items.map((g, i) => (
              <li key={i}>
                {g.text}
                {g.to && <> <Link to={g.to}>Details</Link></>}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}

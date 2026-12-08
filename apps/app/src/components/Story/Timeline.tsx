import React from 'react'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/site/Link'
import snippets from '@/data/snippets.json'
import { snippetLanguage } from '@/lib/snippets'
import { SectionHead } from './Hero'
import { Sheet, type DeckItem } from './Deck'
import './story.css'
import './deck.css'
import './timeline.css'

const pad = (n: number) => String(n).padStart(2, '0')
const slug = (s: string) => s.replace(/[^a-z]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase()

/** Settings carrying a `group`, gathered under a heading each, for a `grouped` Timeline. */
export function inGroups(items: DeckItem[], groups: [group: string, title: string][]): DeckItem[] {
  return groups.map(([group, title]) => ({ name: title, title, text: '', parts: items.filter((p) => p.group === group) }))
}

function Words({ item, lead }: { item: DeckItem; lead: React.ReactNode }) {
  return (
    <div className="tl-words">
      {lead}
      <h3 className="display tl-title">{item.title}</h3>
      <p className="tl-text">{item.text}</p>
      {item.more && (
        <Link to={item.more.to} className="dk-more">
          {item.more.label}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

/**
 * Every step of a sequence laid out at once, top to bottom, on one rail. Each step is a number on the rail, the
 * words, and (where there is one) the code beside them. Nothing scrolls sideways or is pinned: the page's own
 * scrolling is the only movement.
 */
export function Timeline({ id, title, lede, note, items, alt, grouped }: {
  id: string
  title: React.ReactNode
  lede: React.ReactNode
  note?: string
  items: DeckItem[]
  alt?: boolean
  /** Not a sequence: no rail or numbers, just each group under its own heading. */
  grouped?: boolean
}) {
  // the same setting name can sit in two groups; then the group goes into the id too
  const names = items.flatMap((it) => it.parts ?? []).map((p) => slug(p.name))
  const anchorOf = (p: DeckItem) => {
    if (p.anchor) return p.anchor
    const repeated = names.filter((n) => n === slug(p.name)).length > 1
    return [id, repeated && p.group ? slug(p.group) : '', slug(p.name)].filter(Boolean).join('-')
  }
  // a terminal wraps, as does generated SQL, so a long line of either must not shrink the type of every code sheet
  const cols = Math.max(40, ...items.flatMap((it) => it.parts ?? [it]).map((it) => (it.snippet && !['shell', 'sql'].includes(snippetLanguage(it.snippet)) ? Math.max(...snippets[it.snippet].split('\n').map((l) => l.length)) : 0))) + 5
  return (
    <section id={id} className={`sh-band tl${grouped ? ' tl-grouped' : ''}${alt ? ' sh-alt' : ''}`} aria-labelledby={`h-${id}`}>
      <div className="sh-wrap">
        <SectionHead id={`h-${id}`} title={title} lede={lede} note={note} />
        <ol className="tl-list" style={{ '--cols': cols } as React.CSSProperties}>
          {items.map((it, i) => (
            it.parts ? (
              <li key={`${i}-${it.name}`} id={it.anchor} className="tl-step tl-group">
                {!grouped && <span className="tl-node" aria-hidden="true">{pad(i + 1)}</span>}
                <h3 className="display tl-group-h">{it.title}</h3>
                <ul className="tl-parts">
                  {it.parts.map((p) => (
                    <li key={p.name} id={anchorOf(p)} className={`tl-part${p.snippet ? ' has-code' : ''}`}>
                      <Words item={{ ...p, title: p.title }} lead={<code className="tl-key">{p.name}</code>} />
                      {p.snippet && <Sheet item={p} active tight />}
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={`${i}-${it.name}`} id={it.anchor} className={`tl-step${it.main ? ' is-fn' : ''}${it.snippet ? ' has-code' : ''}`}>
                <span className="tl-node" aria-hidden="true">{pad(i + 1)}</span>
                <Words item={it} lead={<p className="note tl-name">{it.name}</p>} />
                {it.snippet && <Sheet item={it} active tight />}
              </li>
            )
          ))}
        </ol>
      </div>
    </section>
  )
}

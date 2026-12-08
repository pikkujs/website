import React from 'react'
import { ArrowDown, ArrowRight, Code2, FlipHorizontal2, Type } from 'lucide-react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import CodeBlock from '@/components/site/CodeBlock'
import { CodeCard } from '@/components/PaperLayout'
import snippets from '@/data/snippets.json'
import snippetsMeta from '@/data/snippets-meta.json'
import { SectionHead } from './Hero'
import './story.css'

export type SnippetKey = keyof typeof snippets & keyof typeof snippetsMeta.sources

export type StoryItem = {
  /** Label on the timeline box. In a list story this is the property's own name. */
  name: string
  /** The heading in the panel, in plain words. */
  title: string
  /** The explanation. Words only, never code. */
  text: string
  /** One short line under the name on a timeline box. */
  gist?: string
  /** List stories only: items sharing a group sit under one hand-written label. */
  group?: string
  /** A template snippet for the code side. Left out when the template has no example. */
  snippet?: SnippetKey
  more?: { to: string; label: string }
  /** Draws the box heavier: the function body itself. */
  main?: boolean
  /** An id for the box, so other pages can link straight to it. */
  anchor?: string
}

type View = 'text' | 'code'
type FlipState = { view: View; flipped: boolean; setView: (v: View) => void }
const ViewContext = React.createContext<FlipState>({ view: 'text', flipped: false, setView: () => {} })

/** One words/code choice for the whole page, so every story flips together. */
export function CodeFlipProvider({ children }: { children: React.ReactNode }) {
  const [view, set] = React.useState<View>('text')
  const [flipped, setFlipped] = React.useState(false)
  const setView = React.useCallback((v: View) => { set(v); setFlipped(true) }, [])
  return <ViewContext.Provider value={{ view, flipped, setView }}>{children}</ViewContext.Provider>
}

/** The page's words/code choice, for other story layouts (the presentation deck) that share it. */
export function useCodeFlip() {
  return React.useContext(ViewContext)
}

/** The flip in each panel's header: words or code. */
function FlipSwitch() {
  const { view, setView } = React.useContext(ViewContext)
  return (
    <div className="sh-flip" role="group" aria-label="Explain in">
      <FlipHorizontal2 className="sh-flip-icon" size={18} aria-hidden="true" />
      <button type="button" aria-pressed={view === 'text'} onClick={() => setView('text')}>
        <Type size={15} aria-hidden="true" />Words
      </button>
      <button type="button" aria-pressed={view === 'code'} onClick={() => setView('code')}>
        <Code2 size={15} aria-hidden="true" />Code
      </button>
    </div>
  )
}

function Face({ item }: { item: StoryItem }) {
  const { view, flipped } = React.useContext(ViewContext)
  const file = item.snippet && snippetsMeta.sources[item.snippet].path.split('#')[0].split('/').pop()
  return (
    <div key={view} className={`sh-face${flipped ? ' is-turning' : ''}`}>
      {view === 'code' && item.snippet ? (
        <CodeCard snippet={item.snippet} filename={file!}>
          <CodeBlock language="typescript">{snippets[item.snippet]}</CodeBlock>
        </CodeCard>
      ) : (
        <>
          {view === 'code' && <p className="sh-nocode">There is no code example for this one yet, so here it is in words.</p>}
          <p className="sh-face-p">{item.text}</p>
        </>
      )}
      {item.more && (
        <Link to={item.more.to} className="sh-more">
          {item.more.label}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}

/** The last box whose top has passed the middle of the window. */
function useFocused(refs: React.RefObject<(HTMLElement | null)[]>) {
  const [active, setActive] = React.useState(0)
  React.useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const line = window.innerHeight * 0.5
      let next = 0
      refs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < line) next = i
      })
      setActive(next)
    }
    const queue = () => { frame ||= requestAnimationFrame(measure) }
    measure()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [refs])
  return active
}

/**
 * A scroll story. The boxes on the right are the subject; the panel on the left explains whichever box is in focus.
 * `chain` draws the boxes as one path a call travels down; `list` draws them as grouped rows.
 */
export function ScrollStory({ id, note, title, lede, items, variant = 'chain', alt, mascot = false }: {
  id: string
  note?: string
  title: React.ReactNode
  lede: React.ReactNode
  items: StoryItem[]
  variant?: 'chain' | 'list'
  alt?: boolean
  mascot?: boolean
}) {
  const refs = React.useRef<(HTMLElement | null)[]>([])
  const active = useFocused(refs)
  const show = (i: number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    refs.current[i]?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
  }
  const next = items[active + 1]
  return (
    <section id={id} className={`sh-band${alt ? ' sh-alt' : ''}`} aria-labelledby={`h-${id}`}>
      <div className="sh-wrap">
        <SectionHead id={`h-${id}`} title={title} lede={lede} note={note} />
        <div className={`sh-story sh-story-${variant}`}>
          <div className="sh-panel">
            <div className="sh-panel-bar">
              <span className="sh-count" aria-live="polite">
                {variant === 'chain' ? 'Step' : 'Property'} {active + 1} <span>of {items.length}</span>
              </span>
              <FlipSwitch />
            </div>
            <div className="sh-slides">
              {items.map((item, i) => (
                <div key={`${i}-${item.name}`} className={`sh-slide${i === active ? ' is-on' : ''}`} aria-hidden={i !== active}>
                  {variant === 'list' && <code className="sh-key">{item.name}</code>}
                  <h3 className="display sh-slide-h">{item.title}</h3>
                  <Face item={item} />
                </div>
              ))}
            </div>
            {next && (
              <button type="button" className="sh-next" onClick={() => show(active + 1)}>
                <ArrowDown size={16} aria-hidden="true" />
                Next: {next.name}
              </button>
            )}
          </div>
          <ol className="sh-line">
            {items.map((item, i) => {
              const state = i === active ? ' is-on' : i < active ? ' is-past' : ''
              const groupStart = variant === 'list' && item.group && item.group !== items[i - 1]?.group
              return (
                <li key={`${i}-${item.name}`} id={item.anchor} ref={(el) => { refs.current[i] = el }} className={`sh-step${state}${item.main ? ' is-fn' : ''}`}>
                  {groupStart && <p className="sh-group note">{item.group}</p>}
                  <button
                    type="button"
                    className="sh-node"
                    aria-current={i === active ? 'step' : undefined}
                    onClick={() => show(i)}
                  >
                    {mascot && item.main && <Pk size={34} color="var(--color-clay)" />}
                    {variant === 'list' ? (
                      <span className="sh-node-text">
                        <code>{item.name}</code>
                        <span>{item.title}</span>
                      </span>
                    ) : (
                      <span className="sh-node-text">
                        <strong>{item.name}</strong>
                        {item.gist && <span>{item.gist}</span>}
                      </span>
                    )}
                  </button>
                  <div className="sh-inline">
                    {variant === 'list' && <h3 className="display sh-inline-h">{item.title}</h3>}
                    <Face item={item} />
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

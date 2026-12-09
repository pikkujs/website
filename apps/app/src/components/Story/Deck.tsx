import React from 'react'
import { Highlight } from 'prism-react-renderer'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronsUpDown, Code2, Copy, Type } from 'lucide-react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import { codeTheme } from '@/components/site/CodeBlock'
import snippets from '@/data/snippets.json'
import snippetsMeta from '@/data/snippets-meta.json'
import { isSnippetTrimmed, snippetLanguage, snippetSourceUrl } from '@/lib/snippets'
import { SectionHead } from './Hero'
import { useCodeFlip, type StoryItem } from './ScrollStory'
import './story.css'
import './deck.css'

/**
 * Lines of the snippet this step is about. A string marks every line containing it; a pair marks the lines from the
 * first line containing the first string to the next line containing the second. Text, not line numbers, so a
 * re-synced snippet keeps its highlight (or loses it quietly, never on the wrong line).
 */
export type Focus = string | [string, string]
export type DeckItem = StoryItem & {
  focus?: Focus[]
  /** A slide that presents several things at once (a group of properties): each with its own short line and code. */
  parts?: DeckItem[]
}

function focusLines(lines: string[], focus: Focus[] = []) {
  const on = new Set<number>()
  for (const f of focus) {
    if (typeof f === 'string') {
      lines.forEach((l, i) => { if (l.includes(f)) on.add(i) })
      continue
    }
    const start = lines.findIndex((l) => l.includes(f[0]))
    if (start < 0) continue
    const end = lines.findIndex((l, i) => i > start && l.includes(f[1]))
    for (let i = start; i <= (end < 0 ? start : end); i++) on.add(i)
  }
  return on
}

/** Must match the wide-screen media query in deck.css: one step per screen, and one step per scroll gesture. */
const WIDE = '(min-width: 900px) and (min-height: 560px)'
const useBeforePaint = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect
const navHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
/** How many folded lines run on from line i. */
const runFrom = (folded: Set<number>, i: number) => { let j = i; while (folded.has(j)) j++; return j - i }
const pad = (n: number) => String(n).padStart(2, '0')

/** "line 10", "lines 5–14", "lines 2, 8 and 12": the lit lines in words, for the caption and for screen readers. */
function lineWords(lit: Set<number>) {
  const ns = [...lit].sort((a, b) => a - b).map((i) => i + 1)
  if (!ns.length) return ''
  const runs: string[] = []
  for (let i = 0; i < ns.length; i++) {
    let j = i
    while (ns[j + 1] === ns[j] + 1) j++
    runs.push(j > i ? `${ns[i]}–${ns[j]}` : `${ns[i]}`)
    i = j
  }
  const list = runs.length > 1 ? `${runs.slice(0, -1).join(', ')} and ${runs[runs.length - 1]}` : runs[0]
  return `${ns.length > 1 ? 'lines' : 'line'} ${list}`
}

/**
 * The code for one step, set straight on the page: numbered lines at a size worked out from the snippet's widest
 * line and its length, so it fills its column without wrapping where it can (and wraps under its own indent where it
 * cannot). The lines that matter sit on a clay wash; every other line keeps its full colour.
 */
export function Sheet(props: Parameters<typeof CodeSheet>[0]) {
  const key = props.item.snippet!
  return snippetLanguage(key) === 'shell' ? <Term command={snippets[key]} /> : <CodeSheet {...props} />
}

/** Terminal snippets outside a deck, one terminal for all of them: for pages that show commands from the template. Needs an `.sh` ancestor. */
export function SnippetTerm({ snippets: keys }: { snippets: (keyof typeof snippets)[] }) {
  // a line two snippets share is shown once
  return <Term command={[...new Set(keys.flatMap((key) => snippets[key].split('\n')))].join('\n')} />
}

/** A command, as typed: a dark terminal rather than a file. */
function Term({ command }: { command: string }) {
  const [copied, setCopied] = React.useState(false)
  // copies what you would type: the commands, without the prompt
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {}
  }
  return (
    <figure className="dk-term">
      <figcaption className="dk-term-bar">
        <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
        Terminal
        <button type="button" className="dk-term-copy" onClick={copy}>
          {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </figcaption>
      <pre className="dk-term-body"><code>
        {command.split('\n').map((line) => (
          <span key={line} className="dk-term-line">{line}</span>
        ))}
      </code></pre>
    </figure>
  )
}

function CodeSheet({ item, active, tight }: {
  item: DeckItem
  /** Showing now: its code can take focus, and it scrolls to the highlighted lines. */
  active: boolean
  /** Fold every run of lines more than three away from a highlighted line, not only long gaps in long snippets. */
  tight?: boolean
}) {
  const key = item.snippet!
  const code = snippets[key].replace(/\n$/, '')
  const lines = code.split('\n')
  const lit = focusLines(lines, item.focus)
  const file = snippetsMeta.sources[key].path.split('#')[0].split('/').pop()
  const source = snippetSourceUrl(key)
  const scroller = React.useRef<HTMLDivElement>(null)
  const [unfolded, setUnfolded] = React.useState(false)
  // On a long snippet, a long run of lines between two highlighted parts folds to "12 more lines", so every
  // highlighted line fits on screen at once. The fold opens in place; the full file is one link away.
  const folded = new Set<number>()
  if (!unfolded && tight && lit.size > 0) {
    const near = (i: number) => [...lit].some((l) => Math.abs(l - i) <= 3)
    const runs: number[][] = []
    lines.forEach((_, i) => {
      if (near(i)) return
      const run = runs.at(-1)
      if (run && run.at(-1) === i - 1) run.push(i)
      else runs.push([i])
    })
    // a fold that hides fewer than three lines costs more than it saves
    runs.filter((r) => r.length >= 3).flat().forEach((i) => folded.add(i))
  } else if (!unfolded && lines.length > 20 && lit.size > 1) {
    const marks = [...lit].sort((a, b) => a - b)
    for (let k = 1; k < marks.length; k++) {
      const from = marks[k - 1] + 3
      const to = marks[k] - 3
      if (to - from >= 5) for (let i = from; i <= to; i++) folded.add(i)
    }
  }

  // Bring the lit lines into view when this step comes up, without moving the page, and fade the bottom edge
  // while there is more code below.
  React.useEffect(() => {
    const box = scroller.current
    if (!active || !box) return
    const more = () => box.classList.toggle('has-more', box.scrollTop + box.clientHeight < box.scrollHeight - 4)
    if (box.scrollHeight > box.clientHeight) {
      const first = box.querySelector<HTMLElement>('.dk-line.is-lit')
      box.scrollTo({ top: Math.max(0, first ? first.offsetTop - box.clientHeight / 4 : 0), behavior: 'auto' })
    }
    more()
    box.addEventListener('scroll', more, { passive: true })
    return () => box.removeEventListener('scroll', more)
  }, [active, unfolded])

  return (
    <figure
      className="dk-sheet"
      style={{ '--rows': lines.length - folded.size + (folded.size ? 1 : 0) } as React.CSSProperties}
    >
      <figcaption className="dk-sheet-bar">
        <span className="dk-file">{file}</span>
        {lit.size > 0 && <span className="dk-lit-note">{lineWords(lit)} highlighted</span>}
        {source && (
          <a href={source} target="_blank" rel="noopener noreferrer" className="dk-source">
            {isSnippetTrimmed(key) ? 'Full source' : 'Source'}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </figcaption>
      <div ref={scroller} className="dk-sheet-scroll" tabIndex={active ? 0 : -1} role="region" aria-label={`Code from ${file}`}>
        <Highlight theme={codeTheme} code={code} language={snippetLanguage(key)}>
          {({ tokens, getTokenProps }) => (
            <pre className="dk-pre"><code>
              {tokens.map((line, i) => folded.has(i) ? (folded.has(i - 1) ? null : (
                <span key={i} className="dk-line dk-fold">
                  <span className="dk-ln" aria-hidden="true" />
                  <button type="button" className="dk-fold-btn" tabIndex={active ? 0 : -1} onClick={() => setUnfolded(true)}>
                    <ChevronsUpDown size={15} aria-hidden="true" />
                    {`Show ${runFrom(folded, i)} more lines`}
                  </button>
                </span>
              )) : (
                <span
                  key={i}
                  className={`dk-line${lit.has(i) ? ' is-lit' : ''}`}
                  style={{ '--ind': lines[i].length - lines[i].trimStart().length } as React.CSSProperties}
                >
                  <span className="dk-ln" aria-hidden="true">{i + 1}</span>
                  <span className="dk-lc">
                    {line.map((t, k) => {
                      const { style, ...rest } = getTokenProps({ token: t })
                      return <span key={k} {...rest} style={style} />
                    })}
                    {'\n'}
                  </span>
                </span>
              ))}
            </code></pre>
          )}
        </Highlight>
      </div>
    </figure>
  )
}

/** The page-wide Words/Code switch. Every story on the page follows it. */
export function Flip({ onFlip }: { onFlip?: () => void }) {
  const { view, setView: set } = useCodeFlip()
  const setView = (v: 'text' | 'code') => { if (v !== view) { onFlip?.(); set(v) } }
  return (
    <div className="dk-flip" role="group" aria-label="Show this page as words or code">
      <button type="button" aria-pressed={view === 'text'} onClick={() => setView('text')}>
        <Type size={16} aria-hidden="true" />Words
      </button>
      <button type="button" aria-pressed={view === 'code'} onClick={() => setView('code')}>
        <Code2 size={16} aria-hidden="true" />Code
      </button>
    </div>
  )
}

function More({ item }: { item: DeckItem }) {
  if (!item.more) return null
  return (
    <Link to={item.more.to} className="dk-more">
      {item.more.label}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  )
}

/** A slide with parts: its parts as a short list; the one in focus shows its explanation (and its code in Code view). */
function Parts({ item, code, anchorOf }: { item: DeckItem; code: boolean; anchorOf: (part: DeckItem) => string }) {
  const parts = item.parts!
  const [on, setOn] = React.useState(0)
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([])
  // a link to one part (#properties-scopes) puts it in focus
  React.useEffect(() => {
    const open = () => {
      const i = parts.findIndex((p) => `#${anchorOf(p)}` === window.location.hash)
      if (i >= 0) setOn(i)
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [parts, anchorOf])
  const onKey = (e: React.KeyboardEvent) => {
    const to = { ArrowDown: on + 1, ArrowUp: on - 1, ArrowRight: on + 1, ArrowLeft: on - 1 }[e.key]
    if (to === undefined || to < 0 || to >= parts.length) return
    e.preventDefault()
    e.stopPropagation()
    setOn(to)
    buttons.current[to]?.focus()
  }
  const part = parts[on]
  return (
    <>
      <div className="dk-words">
        <h3 className="display dk-title">{item.title}</h3>
        <ul className="dk-parts" onKeyDown={onKey}>
          {parts.map((p, i) => (
            <li key={p.name} id={anchorOf(p)} className={i === on ? 'is-on' : undefined}>
              <button
                ref={(el) => { buttons.current[i] = el }}
                type="button"
                aria-expanded={i === on}
                tabIndex={i === on ? 0 : -1}
                onClick={() => setOn(i)}
              >
                <code>{p.name}</code>
                <span>{p.title}</span>
              </button>
              {i === on && (
                <div className="dk-part-more">
                  <p>{p.text}</p>
                  <More item={p} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
      {code && (
        part.snippet
          ? <Sheet key={part.name} item={part} active tight />
          : <div className="dk-nocode"><p className="note">no example of <code>{part.name}</code> in the template yet</p></div>
      )}
    </>
  )
}

/** The words of one step: heading, the explanation, a read-more link. */
function Words({ item, mascot }: { item: DeckItem; mascot: boolean }) {
  return (
    <div className="dk-words">
      {mascot && item.main && <span className="dk-pk" aria-hidden="true"><Pk size={72} color="var(--color-clay)" /></span>}
      <h3 className="display dk-title">{item.title}</h3>
      <p className="dk-text">{item.text}</p>
      <More item={item} />
    </div>
  )
}

/**
 * The current step, read from the page's own scroll position; nothing is stored, so it cannot drift.
 * Wide screens: the deck pins a one-screen stage, and the track behind it is taller by one short distance per step
 * (`--dk-step` in deck.css, the one value to tune). The step is how far the track has scrolled under the stage, in
 * those distances, rounded: so the first and last steps show from the moment the stage pins until it lets go, with
 * no scrolling that changes nothing. Phones: the last slide whose top has passed just under the sticky bar.
 */
function useCurrent(track: React.RefObject<HTMLElement | null>, steps: React.RefObject<(HTMLElement | null)[]>, bar: React.RefObject<HTMLElement | null>, n: number) {
  const [current, setCurrent] = React.useState(0)
  React.useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const t = track.current
      if (!t) return
      if (window.matchMedia(WIDE).matches) {
        const stage = (bar.current?.offsetHeight ?? 0) + (t.querySelector<HTMLElement>('.dk-steps')?.offsetHeight ?? 0)
        const per = n > 1 ? (t.offsetHeight - stage) / (n - 1) : 1
        const travelled = navHeight() - t.getBoundingClientRect().top
        setCurrent(Math.max(0, Math.min(n - 1, Math.round(travelled / per))))
        return
      }
      const line = navHeight() + (bar.current?.offsetHeight ?? 0) + 80
      let next = 0
      steps.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top < line) next = i })
      setCurrent(next)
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
  }, [track, steps, bar, n])
  return current
}

/**
 * A scroll story told as a presentation. Wide screens pin a one-screen stage (a bar with where you are, the page's
 * Words/Code switch and a mark per step, over the step itself) and the page's ordinary scrolling moves it on one step
 * per short distance (useCurrent). Phones get the steps as slides in the flow under a slim sticky bar.
 * `parts` turns a step into a small group shown together (the properties).
 */
export function ScrollDeck({ id, note, title, lede, items, variant = 'chain', alt, label, mascot = false }: {
  id: string
  /** A few words naming the section, kept in the sticky bar once its heading has scrolled away. */
  label?: string
  note?: string
  title: React.ReactNode
  lede: React.ReactNode
  items: DeckItem[]
  variant?: 'chain' | 'list'
  /** Show the chameleon on the step that is the function itself. */
  mascot?: boolean
  alt?: boolean
}) {
  const { view } = useCodeFlip()
  const code = view === 'code'
  const list = variant === 'list'
  const steps = React.useRef<(HTMLElement | null)[]>([])
  const segs = React.useRef<(HTMLButtonElement | null)[]>([])
  const bar = React.useRef<HTMLDivElement>(null)
  const end = React.useRef<HTMLDivElement>(null)
  const menu = React.useRef<HTMLDetailsElement>(null)
  const track = React.useRef<HTMLDivElement>(null)
  const n = items.length
  const active = useCurrent(track, steps, bar, n)
  const word = list ? 'Slide' : 'Step'
  const anchorOf = React.useCallback((p: DeckItem) => p.anchor ?? `${id}-${p.name.replace(/[^a-z]+/gi, '-').replace(/-+$/, '').toLowerCase()}`, [id])

  const go = (i: number) => {
    const t = track.current
    if (!t) return
    let top: number
    if (window.matchMedia(WIDE).matches) {
      // the scroll position at which step i is centred in its share of the track
      const stage = (bar.current?.offsetHeight ?? 0) + (t.querySelector<HTMLElement>('.dk-steps')?.offsetHeight ?? 0)
      const per = n > 1 ? (t.offsetHeight - stage) / (n - 1) : 0
      top = t.getBoundingClientRect().top + window.scrollY - navHeight() + i * per
    } else {
      const el = steps.current[i]
      if (!el) return
      top = el.getBoundingClientRect().top + window.scrollY - navHeight() - (bar.current?.offsetHeight ?? 0)
    }
    window.scrollTo({ top: Math.round(top), behavior: reduced() ? 'instant' : 'smooth' })
  }
  const leave = () => {
    const top = (end.current?.getBoundingClientRect().top ?? 0) + window.scrollY - navHeight()
    window.scrollTo({ top: Math.round(top), behavior: reduced() ? 'instant' : 'smooth' })
  }
  const onSegKey = (e: React.KeyboardEvent) => {
    const to = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: n - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    const i = Math.max(0, Math.min(n - 1, to))
    go(i)
    segs.current[i]?.focus()
  }
  // Flipping changes how tall the steps are on a phone; keep the one being read where it was on screen.
  const kept = React.useRef<{ i: number; top: number } | null>(null)
  const keep = () => {
    const el = steps.current[active]
    if (el) kept.current = { i: active, top: el.getBoundingClientRect().top }
  }
  useBeforePaint(() => {
    const k = kept.current
    kept.current = null
    const el = k && steps.current[k.i]
    if (!k || !el) return
    window.scrollBy({ top: el.getBoundingClientRect().top - k.top, behavior: 'instant' })
  }, [view])

  // a link to a step, or to one property inside a slide, opens that step
  React.useEffect(() => {
    const open = () => {
      const hash = window.location.hash
      const i = items.findIndex((it) => (it.anchor && `#${it.anchor}` === hash) || it.parts?.some((p) => `#${anchorOf(p)}` === hash))
      if (i >= 0) requestAnimationFrame(() => go(i))
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, anchorOf])

  const item = items[active]
  const next = items[active + 1]
  // one code size for the whole deck, from its widest snippet line, so the type does not zoom as you scroll
  const cols = Math.max(40, ...items.flatMap((it) => it.parts ?? [it]).map((it) => (it.snippet ? Math.max(...snippets[it.snippet].split('\n').map((l) => l.length)) : 0))) + 5
  const name = (it: DeckItem) => (list && !it.parts ? <code className="dk-name">{it.name}</code> : it.name)

  return (
    <section
      id={id}
      className={`sh-band dk dk-${variant}${alt ? ' sh-alt' : ''}${code ? ' is-code' : ''}`}
      aria-labelledby={`h-${id}`}
      style={{ '--dk-at': active, '--dk-n': n, '--cols': cols } as React.CSSProperties}
    >
      <div className="sh-wrap">
        <SectionHead id={`h-${id}`} title={title} lede={lede} note={note} />
      </div>

      <div className="dk-track" ref={track}>
        <div className="dk-bar" ref={bar}>
          <p className="dk-count" aria-live="polite">
            <span className="dk-count-n">{pad(active + 1)}</span>
            <span className="dk-count-of"> / {pad(n)}</span>
            <span className="sr-only">{`: ${item.name}`}</span>
          </p>
          <details ref={menu} className="dk-menu" onKeyDown={(e) => { if (e.key === 'Escape' && menu.current?.open) { menu.current.open = false; menu.current.querySelector('summary')?.focus() } }}>
            <summary>
              <span className="dk-count-n">{pad(active + 1)}</span>
              <span className="dk-count-of">/ {pad(n)}</span>
              <span className="dk-menu-name">{name(item)}</span>
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <ol className="dk-menu-list">
              {items.map((it, i) => (
                <li key={`${i}-${it.name}`}>
                  <button type="button" aria-current={i === active ? 'step' : undefined} onClick={() => { if (menu.current) menu.current.open = false; go(i) }}>
                    <span className="dk-spine-n">{pad(i + 1)}</span>
                    {name(it)}
                  </button>
                </li>
              ))}
              <li>
                <button type="button" className="dk-menu-skip" onClick={() => { if (menu.current) menu.current.open = false; leave() }}>
                  Skip the {list ? 'properties' : 'steps'}
                  <ArrowDown size={16} aria-hidden="true" />
                </button>
              </li>
            </ol>
          </details>
          {label && <p className="dk-where" aria-hidden="true">{label}</p>}
          <div className="dk-segs" role="group" aria-label={`Go to a ${word.toLowerCase()}`} onKeyDown={onSegKey}>
            {items.map((it, i) => (
              <button
                key={`${i}-${it.name}`}
                ref={(el) => { segs.current[i] = el }}
                type="button"
                className={`dk-seg${i < active ? ' is-past' : ''}`}
                aria-label={`${word} ${i + 1}: ${it.name}`}
                aria-current={i === active ? 'step' : undefined}
                data-name={it.name}
                tabIndex={i === active ? 0 : -1}
                onClick={() => go(i)}
              />
            ))}
          </div>
          {next ? (
            <button type="button" className="dk-next" onClick={() => go(active + 1)}>
              <ArrowDown size={18} aria-hidden="true" />
              Next: {name(next)}
            </button>
          ) : (
            <button type="button" className="dk-next" onClick={leave}>
              <ArrowDown size={18} aria-hidden="true" />
              Continue
            </button>
          )}
          <Flip onFlip={keep} />
          <span className="dk-mbar-line" aria-hidden="true" />
        </div>

        <ol className="dk-steps">
          {items.map((it, i) => (
            <li
              key={`${i}-${it.name}`}
              id={it.parts ? undefined : it.anchor}
              ref={(el) => { steps.current[i] = el }}
              className={`dk-step${i === active ? ' is-on' : ''}${it.main ? ' is-fn' : ''}${it.snippet || it.parts ? ' has-code' : ''}${it.parts ? ' has-parts' : ''}`}
            >
              <span className="dk-step-n" aria-hidden="true">{pad(i + 1)}</span>
              {it.parts ? (
                <Parts item={it} code={code} anchorOf={anchorOf} />
              ) : (
                <>
                  <Words item={it} mascot={mascot} />
                  {code && it.snippet && <Sheet item={it} active />}
                </>
              )}
              <div className="dk-spine" aria-hidden="true" style={{ '--dk-at': i } as React.CSSProperties}>
                <ol>
                  {items.map((s, k) => (
                    <li key={`${k}-${s.name}`} className={k === i ? 'is-on' : k < i ? 'is-past' : undefined}>
                      <button type="button" tabIndex={-1} onClick={() => go(k)}>
                        <span className="dk-spine-n">{pad(k + 1)}</span>
                        <span>{s.name}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div ref={end} className="dk-end" />
    </section>
  )
}

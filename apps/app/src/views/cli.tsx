import React, { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Copy, ListTree, Search, X } from 'lucide-react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { SnippetTerm } from '@/components/Story/Deck'
import { inlineSpans } from '@/components/Surface/surface-docs'
import { snippetSourceUrl } from '@/lib/snippets'
import reference from '@/data/cli-reference.json'
import { sinceOf } from '@/lib/api-history'
import { GUIDES } from './cli-page/guides'
import { examplesFor } from './cli-page/examples'
import styles from './cli-page/cli-reference.module.css'

/* ════════════════════════════════════════════════════════════════
   The CLI reference: every pikku command and flag, as a manual page.

   All of it is generated. src/data/cli-reference.json is written by
   `npm run sync-api-surface` from the command table @pikku/cli ships, and
   the examples are the shop template's own package.json scripts, through
   the snippet sync. The only hand-kept thing is which feature page explains
   each command (cli-page/guides.ts).

   The whole reference is in the prerendered HTML, so the browser's own find
   and a search engine both see it. Search filters what is already there.
   ════════════════════════════════════════════════════════════════ */

interface Flag {
  name: string
  short?: string
  type: string
  choices?: string[]
  default?: string
  doc?: string
}
interface Command {
  name: string
  slug: string
  summary?: string
  docs?: string
  usage: string
  args: { name: string; required?: boolean; variadic?: boolean }[]
  flags: Flag[]
  provider?: string
}
interface Top {
  name: string
  slug: string
  summary?: string
  commands: Command[]
}
interface Reference {
  version: string
  defaultCommand: string | null
  groups: { name: string; tops: Top[] }[]
  globalFlags: Flag[]
  stats: { commands: number; flags: number }
}

const REF = reference as unknown as Reference
const TOPS = REF.groups.flatMap((group) => group.tops)
const COMMANDS = TOPS.flatMap((top) => top.commands)
const EXAMPLES = examplesFor(COMMANDS.map((command) => command.name))
const groupSlug = (name: string) => `group-${name.toLowerCase().replace(/[^a-z]+/g, '-')}`

/* ── search ─────────────────────────────────────────────────── */

const flagText = (flag: Flag) =>
  `${flag.name} ${flag.short ?? ''} ${flag.type} ${flag.choices?.join(' ') ?? ''} ${flag.doc ?? ''}`.toLowerCase()
const OWN_TEXT = new Map(
  COMMANDS.map((command) => [
    command.slug,
    `${command.name} ${command.summary ?? ''} ${command.docs ?? ''} ${command.provider ?? ''}`.toLowerCase(),
  ])
)
const FLAG_TEXT = new Map(COMMANDS.map((command) => [command.slug, command.flags.map(flagText)]))
const GLOBAL_TEXT = REF.globalFlags.map(flagText)

interface Matches {
  /** Commands that match, by slug, with the flags that carry the match. */
  commands: Map<string, Set<string>>
  globals: Set<string>
  /** The command a person most likely meant: Enter goes there. */
  best: string | null
}

/** Every term has to appear somewhere in the command: its name, its prose or its flags. */
const searchFor = (input: string): Matches | null => {
  const terms = input
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    // "pikku db" is a way of writing "db"; every command is a pikku command
    .filter((term, index) => !(index === 0 && term === 'pikku'))
  if (terms.length === 0) return null
  const commands = new Map<string, Set<string>>()
  let best: string | null = null
  let bestScore = Infinity
  const wanted = terms.join(' ')
  for (const command of COMMANDS) {
    const own = OWN_TEXT.get(command.slug)!
    const flags = FLAG_TEXT.get(command.slug)!
    const rest = terms.filter((term) => !own.includes(term))
    if (!rest.every((term) => flags.some((text) => text.includes(term)))) continue
    // the flags that answer the part of the query the command's own words do not
    const hits = new Set<string>()
    if (rest.length > 0) {
      command.flags.forEach((flag, index) => {
        if (rest.every((term) => flags[index].includes(term))) hits.add(flag.name)
      })
    }
    commands.set(command.slug, hits)
    const score =
      command.name === wanted ? 0 : command.name.startsWith(wanted) ? 1 + command.name.length / 100 : rest.length === 0 ? 3 : 4
    if (score < bestScore) {
      bestScore = score
      best = command.slug
    }
  }
  const globals = new Set<string>()
  REF.globalFlags.forEach((flag, index) => {
    if (terms.every((term) => GLOBAL_TEXT[index].includes(term))) globals.add(flag.name)
  })
  if (!best && globals.size > 0) best = 'global-options'
  return { commands, globals, best }
}

/* ── small parts ────────────────────────────────────────────── */

/** Doc comments name things in backticks. */
function Prose({ text }: { text: string }) {
  return (
    <>
      {inlineSpans(text).map((span, index) =>
        span.code ? <code key={index}>{span.text}</code> : <React.Fragment key={index}>{span.text}</React.Fragment>
      )}
    </>
  )
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 1800)
    return () => clearTimeout(timer)
  }, [state])
  const copy = () => {
    if (!navigator.clipboard) return setState('failed')
    navigator.clipboard.writeText(text).then(
      () => setState('copied'),
      () => setState('failed')
    )
  }
  return (
    <button type="button" className={styles.copy} onClick={copy} aria-label={label}>
      {state === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-hidden="true">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Select it' : 'Copy'}</span>
      <span role="status" className="sr-only">
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed. Select the text to copy it.' : ''}
      </span>
    </button>
  )
}

function Usage({ text, name }: { text: string; name: string }) {
  return (
    <div className={styles.usage}>
      <code>{text}</code>
      <CopyButton text={text} label={`Copy the usage of ${name}`} />
    </div>
  )
}

const Since = ({ at }: { at?: string }) => (at ? <span className={styles.since}>since {at}</span> : null)

function FlagTable({ flags, hits, caption, owner }: { flags: Flag[]; hits?: Set<string>; caption: string; owner: string }) {
  return (
    <table className={styles.flags}>
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Flag</th>
          <th scope="col">Type</th>
          <th scope="col">Default</th>
          <th scope="col">Description</th>
        </tr>
      </thead>
      <tbody>
        {flags.map((flag) => (
          <tr key={flag.name} data-hit={hits?.has(flag.name) || undefined}>
            <th scope="row" className={styles.flagName}>
              <code>{flag.name}</code>
              {flag.short && <code className={styles.short}>{flag.short}</code>}
              <Since at={sinceOf(`cli:${owner ? `${owner} ` : ''}${flag.name}`)} />
            </th>
            <td className={styles.flagType} data-label="type">
              <code>{flag.choices ? flag.choices.join(' | ') : flag.type}</code>
            </td>
            <td className={styles.flagDefault} data-label="default">
              {flag.default !== undefined ? <code>{flag.default}</code> : <span className={styles.none}>none</span>}
            </td>
            <td className={styles.flagDoc}>{flag.doc ? <Prose text={flag.doc} /> : null}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Examples({ name }: { name: string }) {
  const keys = EXAMPLES.get(name)
  if (!keys?.length) return null
  const source = snippetSourceUrl(keys[0])
  return (
    <div className={styles.examples}>
      <p className={styles.label}>
        From the shop template
        {source && (
          <a href={source} target="_blank" rel="noopener noreferrer" className={styles.source}>
            package.json
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </p>
      <SnippetTerm snippets={keys} />
    </div>
  )
}

/** What a command says, how to run it, its flags and its examples. */
function CommandBody({ command, hits }: { command: Command; hits?: Set<string> }) {
  const text = command.docs ?? command.summary
  return (
    <>
      {text && (
        <p className={styles.prose}>
          <Prose text={text} />
        </p>
      )}
      {command.provider && (
        <p className={styles.provider}>
          From <code>{command.provider}</code>, bundled with the CLI.
        </p>
      )}
      <Usage text={command.usage} name={`pikku ${command.name}`} />
      {command.flags.length > 0 && (
        <FlagTable flags={command.flags} hits={hits} owner={command.name} caption={`Flags of pikku ${command.name}`} />
      )}
      <Examples name={command.name} />
    </>
  )
}

const CommandArticle = memo(function CommandArticle({
  command,
  hidden,
  hits,
}: {
  command: Command
  hidden: boolean
  hits?: Set<string>
}) {
  return (
    <article id={command.slug} className={styles.cmd} hidden={hidden} aria-labelledby={`${command.slug}-h`}>
      <h4 id={`${command.slug}-h`} className={styles.cmdName}>
        <a href={`#${command.slug}`}>
          <span className={styles.pk}>pikku</span> {command.name}
        </a>
        <Since at={sinceOf(`cli:${command.name}`)} />
      </h4>
      <CommandBody command={command} hits={hits} />
    </article>
  )
})

const TopSection = memo(function TopSection({ top, matches }: { top: Top; matches: Matches | null }) {
  const own = top.commands[0]?.name === top.name ? top.commands[0] : null
  const subs = own ? top.commands.slice(1) : top.commands
  const shows = (command: Command) => !matches || matches.commands.has(command.slug)
  const visible = top.commands.some(shows)
  const guide = GUIDES[top.name]
  return (
    <section id={top.slug} data-top={top.name} className={styles.top} hidden={!visible} aria-labelledby={`${top.slug}-h`}>
      <div className={styles.topHead}>
        <h3 id={`${top.slug}-h`} className={styles.topName}>
          <a href={`#${top.slug}`}>
            <span className={styles.pk}>pikku</span> {top.name}
          </a>
        </h3>
        {guide && (
          <Link to={guide.to} className={styles.guide}>
            Explained on {guide.label}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>
      {own ? (
        !matches || matches.commands.has(own.slug) ? (
          <div className={styles.ownBody}>
            <CommandBody command={own} hits={matches?.commands.get(own.slug)} />
          </div>
        ) : null
      ) : (
        top.summary && (
          <p className={`${styles.prose} ${styles.topSummary}`}>
            <Prose text={top.summary} />
          </p>
        )
      )}
      {subs.length > 0 && (
        <div className={styles.subs}>
          {subs.map((command) => (
            <CommandArticle
              key={command.slug}
              command={command}
              hidden={!shows(command)}
              hits={matches?.commands.get(command.slug)}
            />
          ))}
        </div>
      )}
    </section>
  )
})

/* The reference itself, kept apart so the scroll-spy and the drawer do not re-render 207 commands. */
const Reference = memo(function Reference({ matches }: { matches: Matches | null }) {
  const globalsShown = !matches || matches.globals.size > 0
  return (
    <>
      {REF.groups.map((group) => {
        const visible = !matches || group.tops.some((top) => top.commands.some((c) => matches.commands.has(c.slug)))
        return (
          <section key={group.name} id={groupSlug(group.name)} className={styles.group} hidden={!visible} aria-labelledby={`${groupSlug(group.name)}-h`}>
            <h2 id={`${groupSlug(group.name)}-h`} className={styles.groupName}>
              {group.name}
            </h2>
            {group.tops.map((top) => (
              <TopSection key={top.slug} top={top} matches={matches} />
            ))}
          </section>
        )
      })}
      <section id="global-options" data-top="global-options" className={`${styles.group} ${styles.globals}`} hidden={!globalsShown} aria-labelledby="global-options-h">
        <h2 id="global-options-h" className={styles.groupName}>
          Global options
        </h2>
        <p className={styles.prose}>Every command accepts these, as well as its own flags.</p>
        <FlagTable
          flags={matches ? REF.globalFlags.filter((flag) => matches.globals.has(flag.name)) : REF.globalFlags}
          caption="Flags every command accepts"
          owner=""
        />
      </section>
    </>
  )
})

/* ── the navigator ──────────────────────────────────────────── */

const Navigator = memo(function Navigator({
  active,
  matches,
  onGo,
}: {
  active: string | null
  matches: Matches | null
  onGo: (event: React.MouseEvent<HTMLAnchorElement>, slug: string) => void
}) {
  return (
    <nav aria-label="Commands" className={styles.navInner}>
      {REF.groups.map((group) => (
        <div key={group.name} className={styles.navGroup}>
          <p className={styles.navGroupName}>{group.name}</p>
          <ul>
            {group.tops.map((top) => {
              const count = top.commands.filter((c) => !matches || matches.commands.has(c.slug)).length
              return (
                <li key={top.slug}>
                  <a
                    href={`#${top.slug}`}
                    className={styles.navLink}
                    aria-current={active === top.name ? 'location' : undefined}
                    data-dim={(matches && count === 0) || undefined}
                    onClick={(event) => onGo(event, top.slug)}
                  >
                    <span>{top.name}</span>
                    {top.commands.length > 1 && (
                      <span className={styles.navCount} aria-label={`${top.commands.length} commands`}>
                        {top.commands.length}
                      </span>
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
      <div className={styles.navGroup}>
        <ul>
          <li>
            <a
              href="#global-options"
              className={styles.navLink}
              aria-current={active === 'global-options' ? 'location' : undefined}
              onClick={(event) => onGo(event, 'global-options')}
            >
              <span>Global options</span>
              <span className={styles.navCount}>{REF.globalFlags.length}</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
})

/* ── the page ───────────────────────────────────────────────── */

/** Below lg the navigator is a drawer and the search bar has less room. Must match the CSS. */
const NARROW = '(max-width: 1023.98px)'
const useNarrow = () =>
  useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(NARROW)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    () => window.matchMedia(NARROW).matches,
    () => false
  )

const SUGGESTIONS = ['db migrate', '--port', 'deploy']

/** Scroll to an id, leaving room for the sticky bars, and mark it as the one linked to. */
const reveal = (slug: string, focus = false) => {
  const target = document.getElementById(slug)
  if (!target) return
  document.querySelectorAll('[data-target]').forEach((each) => each.removeAttribute('data-target'))
  target.setAttribute('data-target', '')
  target.scrollIntoView({ block: 'start' })
  if (focus) target.querySelector<HTMLElement>('h2 a, h3 a, h4 a, h2')?.focus({ preventScroll: true })
}

export default function CliReferencePage() {
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const matches = useMemo(() => searchFor(deferred), [deferred])
  const [active, setActive] = useState<string | null>(null)
  const [navOpen, setNavOpen] = useState(false)
  const narrow = useNarrow()
  const searchRef = useRef<HTMLInputElement>(null)
  const navButtonRef = useRef<HTMLButtonElement>(null)

  /* A link from the old /api CLI tab can carry a search; a #fragment names a command. */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q')
    if (q) setQuery(q)
    const open = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1))
      if (!slug || slug === 'main') return
      requestAnimationFrame(() => reveal(slug))
      // the webfonts change every line's height once they arrive
      document.fonts?.ready.then(() => reveal(slug))
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])

  /* `/` searches, as on every reference page; typed into a field it is a slash. */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable], [role="dialog"]')) return
      event.preventDefault()
      event.stopPropagation()
      searchRef.current?.focus()
      searchRef.current?.select()
    }
    document.addEventListener('keydown', onKey, true)
    return () => document.removeEventListener('keydown', onKey, true)
  }, [])

  /* Which command is at the top of the screen, for the navigator. */
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-top]')
    const seen = new Map<string, boolean>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) seen.set((entry.target as HTMLElement).dataset.top!, entry.isIntersecting)
        const first = [...sections].find((section) => seen.get(section.dataset.top!))
        if (first) setActive(first.dataset.top!)
      },
      { rootMargin: '-190px 0px -50% 0px' }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  /* The navigator follows along, without moving the page. */
  const navRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const box = navRef.current
    const link = box?.querySelector<HTMLElement>('[aria-current]')
    if (!box || !link || navOpen) return
    // the navigator is positioned (sticky, or fixed as a drawer), so a link's offsetTop is already within it
    const top = link.offsetTop
    if (top < box.scrollTop + 40 || top > box.scrollTop + box.clientHeight - 80) {
      box.scrollTop = top - box.clientHeight / 3
    }
  }, [active, navOpen])

  useEffect(() => {
    if (!navOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setNavOpen(false)
      navButtonRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    navRef.current?.querySelector<HTMLElement>('[aria-current], a')?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [navOpen])

  /* A link to something the search has hidden clears the search first. */
  const go = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
      setNavOpen(false)
      if (!query && window.location.hash !== `#${slug}`) return
      event.preventDefault()
      setQuery('')
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (window.location.hash !== `#${slug}`) history.pushState(null, '', `#${slug}`)
          reveal(slug, true)
        })
      )
    },
    [query]
  )

  const shown = matches ? matches.commands.size : COMMANDS.length
  const status = matches
    ? shown === 0 && matches.globals.size === 0
      ? `Nothing matches “${deferred.trim()}”`
      : `${shown} ${shown === 1 ? 'command matches' : 'commands match'}${matches.globals.size ? `, and ${matches.globals.size} global ${matches.globals.size === 1 ? 'option' : 'options'}` : ''}`
    : `${REF.stats.commands} commands · ${REF.stats.flags} flags`
  const activeTop = active === 'global-options' ? 'Global options' : active
  const empty = matches && shown === 0 && matches.globals.size === 0

  return (
    <Layout>
      <div className={`sh ${styles.page}`}>
        <header className={styles.head}>
          <div className={styles.headText}>
            <h1 className={`display ${styles.title}`}>CLI reference</h1>
            <p className={styles.lead}>
              Every <code>pikku</code> command and flag in version {REF.version}, read from the command table the CLI
              ships. What a command is for is explained on its feature page; this is where you look up how to call it.
            </p>
          </div>
          <dl className={styles.run}>
            <div>
              <dt>On an Apple Silicon Mac</dt>
              <dd>
                <Usage text="brew install pikkujs/pikku/pikku" name="the Homebrew install" />
              </dd>
            </div>
            <div>
              <dt>Anywhere else</dt>
              <dd>
                Run the copy in your project with <code>bunx pikku</code>, as in <code>bunx pikku dev</code>.
              </dd>
            </div>
            <div>
              <dt>Flags</dt>
              <dd>
                {REF.defaultCommand && (
                  <>
                    <code>pikku</code> on its own runs <code>pikku {REF.defaultCommand}</code>.{' '}
                  </>
                )}
                Flags are kebab-case, as <code>--port=8080</code>, and <code>--no-&lt;flag&gt;</code> turns a boolean off.
              </dd>
            </div>
          </dl>
        </header>

        <div className={styles.layout} data-nav={navOpen ? 'open' : undefined}>
          <aside className={styles.side} id="cli-commands" ref={navRef}>
            <Navigator active={active} matches={matches} onGo={go} />
          </aside>

          <div className={styles.main}>
            <div className={styles.bar}>
              <button
                ref={navButtonRef}
                type="button"
                className={styles.navButton}
                aria-expanded={navOpen}
                aria-controls="cli-commands"
                aria-label={activeTop ? `Commands, at ${activeTop}` : 'Commands'}
                onClick={() => setNavOpen((open) => !open)}
              >
                <ListTree size={17} aria-hidden="true" />
                {activeTop ? (
                  <span className={styles.navButtonName}>{activeTop}</span>
                ) : (
                  <span className={styles.navButtonLabel}>Commands</span>
                )}
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div className={styles.search}>
                <Search size={17} aria-hidden="true" className={styles.searchIcon} />
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  placeholder={narrow ? 'Search the CLI' : 'Search commands, flags and descriptions'}
                  aria-label="Search commands, flags and descriptions"
                  aria-describedby="cli-status"
                  autoComplete="off"
                  spellCheck={false}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape' && query) {
                      event.preventDefault()
                      setQuery('')
                    }
                    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                      const best = searchFor(query)?.best
                      if (!best) return
                      event.preventDefault()
                      history.replaceState(null, '', `#${best}`)
                      reveal(best, true)
                    }
                  }}
                />
                {query ? (
                  <button type="button" className={styles.clear} onClick={() => { setQuery(''); searchRef.current?.focus() }} aria-label="Clear the search">
                    <X size={16} aria-hidden="true" />
                  </button>
                ) : (
                  <kbd className={styles.slash} aria-hidden="true">/</kbd>
                )}
              </div>
              <p id="cli-status" className={styles.status} role="status" aria-live="polite">
                {status}
              </p>
            </div>

            {empty && (
              <div className={styles.empty}>
                <p>
                  Nothing matches <code>{deferred.trim()}</code>. Try{' '}
                  {SUGGESTIONS.map((each, index) => (
                    <React.Fragment key={each}>
                      {index > 0 && (index === SUGGESTIONS.length - 1 ? ' or ' : ', ')}
                      <button type="button" className={styles.suggest} onClick={() => setQuery(each)}>
                        {each}
                      </button>
                    </React.Fragment>
                  ))}
                  .
                </p>
              </div>
            )}

            <Reference matches={matches} />
          </div>

          <button type="button" className={styles.scrim} aria-hidden="true" tabIndex={-1} onClick={() => setNavOpen(false)} />
        </div>
      </div>
    </Layout>
  )
}

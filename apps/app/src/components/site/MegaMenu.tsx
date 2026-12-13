import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ChevronDown } from 'lucide-react'
import Link from './Link'
import { featureGroup, type FeatureGroupData, type GroupId, type MenuEntry } from './nav-data'

/* Which groups share a column. Below 1180px there are four, and the one-sub-column groups stack together. The columns
   are arranged here rather than in CSS so that the tab order is always the order on screen. */
const WIDE: GroupId[][] = [['write', 'platform'], ['addons'], ['data', 'apps'], ['call'], ['safe'], ['test', 'ship']]
const NARROW: GroupId[][] = [['write', 'platform', 'data', 'apps'], ['addons', 'ship'], ['call'], ['safe', 'test']]
const NARROW_QUERY = '(max-width: 1179px)'

const watchNarrow = (changed: () => void) => {
  const media = window.matchMedia(NARROW_QUERY)
  media.addEventListener('change', changed)
  return () => media.removeEventListener('change', changed)
}
const isNarrow = () => window.matchMedia(NARROW_QUERY).matches

function Group({ group, narrow, close }: { group: FeatureGroupData; narrow: boolean; close: () => void }) {
  const split = narrow ? undefined : group.split
  const lists: MenuEntry[][] = split ? [group.entries.slice(0, split), group.entries.slice(split)] : [group.entries]
  const heading = `mega-${group.id}`
  return (
    <div className={`mega-group${split ? ' is-split' : ''}`} role="group" aria-labelledby={heading} style={{ '--pig': group.pig } as React.CSSProperties}>
      <div className="mega-label" id={heading}>{group.title}</div>
      <div className="mega-lists">
        {lists.map((entries) => (
          <ul key={entries[0].id}>
            {entries.map((e) => {
              const Icon = e.icon
              return (
                <li key={e.id}>
                  <Link to={e.url} className="mega-item" onClick={close}>
                    <span className="mega-icon" aria-hidden="true"><Icon size={16} /></span>
                    <span className="mega-item-label">{e.label}</span>
                    {e.badge && <span className="mega-badge">{e.badge}</span>}
                  </Link>
                </li>
              )
            })}
          </ul>
        ))}
      </div>
    </div>
  )
}

/** "Features" mega menu: opens on hover and on click/Enter; closes on Escape, outside click and when focus leaves. */
export function MegaMenu() {
  const [open, setOpen] = useState(false)
  const narrow = useSyncExternalStore(watchNarrow, isNarrow, () => false)
  const ref = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const byHover = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const clear = () => { if (timer.current) clearTimeout(timer.current) }
  const close = () => setOpen(false)
  useEffect(() => {
    if (!open) return
    const out = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (ref.current?.contains(document.activeElement)) trigger.current?.focus()
      byHover.current = false
      setOpen(false)
    }
    document.addEventListener('mousedown', out); document.addEventListener('keydown', key)
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', key) }
  }, [open])
  useEffect(() => clear, [])
  return (
    <div className="mega" ref={ref}
      onMouseEnter={() => { clear(); if (!open) byHover.current = true; setOpen(true) }}
      onMouseLeave={() => { clear(); timer.current = setTimeout(() => { byHover.current = false; setOpen(false) }, 160) }}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false) }}>
      <button ref={trigger} type="button" className="nav-link mega-trigger" aria-expanded={open} aria-controls="mega-panel" onClick={() => { if (byHover.current) { byHover.current = false; setOpen(true) } else setOpen((v) => !v) }}>
        Features <ChevronDown size={14} aria-hidden className={open ? 'rot' : ''} />
      </button>
      <div id="mega-panel" className={`mega-panel${open ? ' is-open' : ''}`}>
        <div className="mega-grid">
          {(narrow ? NARROW : WIDE).map((column) => (
            <div key={column[0]} className="mega-col">
              {column.map((id) => <Group key={id} group={featureGroup(id)} narrow={narrow} close={close} />)}
            </div>
          ))}
        </div>
        <div className="mega-foot"><Link to="/features" onClick={close}>View all features, with what each one does →</Link></div>
      </div>
    </div>
  )
}

import React from 'react'
import './jumpbar.css'

export type Jump = { id: string; label: string }

/**
 * A row of links that stays under the site header, marking the section being read. It must be a direct child
 * of the page wrapper to stay stuck for the whole page.
 */
export function JumpBar({ label, items }: { label: string; items: Jump[] }) {
  const [current, setCurrent] = React.useState('')
  const list = React.useRef<HTMLUListElement>(null)

  React.useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      // the section being read is the last one whose top has passed just under the bar
      const nav = list.current?.parentElement
      // measured from where the bar sticks, so nothing is marked while it still sits further down the page
      const line = nav ? parseFloat(getComputedStyle(nav).top) + nav.offsetHeight + 48 : 0
      let found = ''
      for (const it of items) {
        const el = document.getElementById(it.id)
        if (el && el.getBoundingClientRect().top <= line) found = it.id
      }
      setCurrent(found)
    }
    const queue = () => { frame ||= requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [items])

  // on a narrow screen the row scrolls sideways: fade only the edges that hide more links
  const [more, setMore] = React.useState('')
  React.useEffect(() => {
    const ul = list.current
    if (!ul) return
    const edges = () => {
      const end = ul.scrollWidth - ul.clientWidth - ul.scrollLeft
      setMore([ul.scrollLeft > 2 && 'start', end > 2 && 'end'].filter(Boolean).join(' '))
    }
    edges()
    ul.addEventListener('scroll', edges, { passive: true })
    window.addEventListener('resize', edges)
    return () => {
      ul.removeEventListener('scroll', edges)
      window.removeEventListener('resize', edges)
    }
  }, [])

  // and keep the marked link centred in it, without moving the page
  React.useEffect(() => {
    const ul = list.current
    const a = ul?.querySelector<HTMLElement>('[aria-current]')
    if (!ul || !a || ul.scrollWidth <= ul.clientWidth) return
    const box = ul.getBoundingClientRect()
    const at = a.getBoundingClientRect()
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ul.scrollTo({ left: ul.scrollLeft + at.left - box.left - (box.width - at.width) / 2, behavior: calm ? 'auto' : 'smooth' })
  }, [current])

  return (
    <nav className="jb" aria-label={label} data-more={more || undefined}>
      <ul className="sh-wrap jb-list" ref={list}>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} aria-current={current === it.id ? 'location' : undefined}>{it.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

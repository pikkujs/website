import React from 'react'
import { Pk } from '@pikku/theme-brand'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from '@/components/site/Link'
import './story.css'

/** The one hero shape for the homepage and every feature page: words on the left, a drawing on the right. */
export function Hero({ title, tagline, art, note, children }: {
  title: React.ReactNode
  tagline: React.ReactNode
  art: React.ReactNode
  /** A short margin note in the author's hand, beside the title. */
  note?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section className="sh-hero" aria-labelledby="h-hero">
      <div className="sh-wrap sh-hero-grid">
        <div className="sh-hero-words">
          <h1 id="h-hero" className="display sh-h1">{title}</h1>
          <p className="sh-tagline">{tagline}</p>
          {children && <div className="sh-actions">{children}</div>}
          {note && <p className="note sh-hero-note" aria-hidden="true">{note}</p>}
        </div>
        <div className="sh-hero-art">{art}</div>
      </div>
    </section>
  )
}

/** A section heading with its lede, and an optional margin note written beside it. */
export function SectionHead({ id, title, lede, note, children }: {
  id: string
  title: React.ReactNode
  lede?: React.ReactNode
  note?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="sh-head">
      <div className="sh-head-words">
        <h2 id={id} className="display sh-h2">{title}</h2>
        {lede && <p className="sh-lede">{lede}</p>}
      </div>
      {note && <p className="note sh-margin" aria-hidden="true">{note}</p>}
      {children}
    </div>
  )
}

type Page = { to: string; label: string }

/**
 * The page's last word. Given `back` and `next`, it reads as a page in a run: where you came from on the left, where
 * the story goes on the right, and anything else (`children`) under the sentence.
 */
export function Close({ title, children, mascot = true, back, next }: {
  title: React.ReactNode
  children: React.ReactNode
  mascot?: boolean
  back?: Page
  next?: Page
}) {
  return (
    <section className="sh-close" aria-labelledby="h-close">
      <div className="sh-wrap sh-close-inner">
        {mascot && <Pk size={72} color="var(--color-clay)" />}
        <h2 id="h-close" className="display sh-close-h">{title}</h2>
        <div className="sh-actions">{children}</div>
        {(back || next) && (
          <nav className="sh-pager" aria-label="Previous and next page">
            {back && (
              <Link to={back.to} className="sh-page sh-page-back">
                <span className="note">back</span>
                <strong className="display"><ArrowLeft size={22} aria-hidden="true" />{back.label}</strong>
              </Link>
            )}
            {next && (
              <Link to={next.to} className="sh-page sh-page-next">
                <span className="note">next</span>
                <strong className="display">{next.label}<ArrowRight size={22} aria-hidden="true" /></strong>
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  )
}

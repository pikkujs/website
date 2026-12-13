import React, { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Pk } from '@pikku/theme-brand'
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


/**
 * The page's last word. Given `back` and `next`, it reads as a page in a run: where you came from on the left, where
 * the story goes on the right, and anything else (`children`) under the sentence.
 */
/** One line of copyable text: a command to run, or a prompt to hand an agent. */
function CopyLine({ text, copyText, prompt = false, label }: { text: string; copyText?: string; prompt?: boolean; label: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyText ?? text)
      setDone(true)
      setTimeout(() => setDone(false), 1600)
    } catch {}
  }
  return (
    <div className="sh-copyline">
      <code>{!prompt && <span className="sh-copyline-prompt" aria-hidden="true">$</span>}<span className="sh-copyline-text">{text}</span></code>
      <button type="button" className="sh-copyline-btn" onClick={copy} aria-label={done ? 'Copied' : label}>
        {done ? <Check size={15} /> : <Copy size={15} />}
        <span>{done ? 'Copied' : 'copy'}</span>
      </button>
    </div>
  )
}

export function Close({ title, children, mascot = false, lead, command, agentPrompt, agentPromptCopy }: {
  title: React.ReactNode
  children: React.ReactNode
  mascot?: boolean
  /** A short bold line and a sentence under the title, with the command to run. */
  lead?: { headline: string; text: string }
  command?: string
  /** A prompt to hand a coding agent, shown under the buttons. */
  agentPrompt?: string
  /** What the prompt copies, when it differs from what it shows (an unfinished sentence for the reader to complete). */
  agentPromptCopy?: string
}) {
  return (
    <section className="sh-close" aria-labelledby="h-close">
      <div className="sh-wrap sh-close-inner">
        {mascot && <Pk size={72} color="var(--color-clay)" />}
        <h2 id="h-close" className="display sh-close-h">{title}</h2>
        {lead && (
          <div className="sh-close-lead">
            <p className="sh-close-lead-h">{lead.headline}</p>
            <p>{lead.text}</p>
          </div>
        )}
        {command && <CopyLine text={command} label="Copy command" />}
        <div className="sh-actions">{children}</div>
        {agentPrompt && (
          <div className="sh-close-agent">
            <p>or hand it to your AI coding agent</p>
            <CopyLine text={agentPrompt} copyText={agentPromptCopy} prompt label="Copy prompt" />
          </div>
        )}
      </div>
    </section>
  )
}

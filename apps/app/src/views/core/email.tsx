import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { FLOW, PROPERTY_GROUPS, STORY } from './email-page/content'

/** A template sheet with gaps, a function box, and an envelope flying out. */
function EnvelopeArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="emailT">
      <title id="emailT">A template sheet with blanks marked name and link feeds a box marked fn, and a sealed envelope flies out of it.</title>
      <ellipse className="wash" cx="250" cy="190" rx="200" ry="140" />
      {/* the template sheet */}
      <path className="ink ink-fill" d="M28 92 L148 88 L152 262 L32 266 Z" />
      <path className="ink" d="M126 88 L152 114 M126 89 L127 114 L151 113" />
      <path className="ink ink-thin" d="M48 130 L118 128 M48 214 L132 212 M48 236 L104 235" />
      <path className="ink ink-clay" d="M48 152 L76 151 M84 152 L132 150 M48 182 L64 181 M72 182 L130 180" />
      <text className="hand" x="90" y="80" textAnchor="middle">{'{{name}}'}</text>
      {/* into the function */}
      <path className="ink ink-clay" d="M160 176 C 182 172, 192 178, 208 176 M198 168 L210 176 L198 184" />
      <path className="ink ink-fill" d="M214 126 L300 124 L302 230 L216 232 Z" />
      <text className="fn" x="258" y="190" textAnchor="middle">fn</text>
      {/* the envelope flying out */}
      <path className="ink ink-clay" d="M310 150 C 330 120, 350 104, 372 96" />
      <path className="ink ink-thin ink-dash" d="M304 176 C 330 160, 352 150, 368 146" />
      <g transform="rotate(-12 410 92)">
        <path className="ink ink-fill" d="M362 66 L460 64 L462 124 L364 126 Z" />
        <path className="ink ink-clay" d="M363 67 L412 100 L461 65" />
      </g>
      <text className="hand" x="420" y="168" textAnchor="middle">sent</text>
      {/* the desk */}
      <path className="ink" d="M190 330 C 260 326, 360 334, 452 328" />
      <text className="hand" x="120" y="300" textAnchor="middle">reset-password</text>
    </svg>
  )
}

export default function EmailPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Email"
            tagline="Write it once as a template. Send it from any function, in their language."
            art={<EnvelopeArt />}
            note="logged while you build"
          >
            <Link to="/docs/api/email-service" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Take the shop’s password reset."
            lede="Someone forgets their password. Better Auth asks the shop’s email service to send reset-password, with the reset link as its data. The template was written once as files, compiled into a typed renderer, and filled in for this one person."
            note="the same path for every email"
          >
            <Flow mascot={false} title="From template files to a sent email" stages={FLOW} />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Here is that email, from the file to the inbox."
            lede="What you write, what Pikku generates, and what happens when a function sends it."
            note="follow the email"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="A few commands, one folder, one call."
            lede="The commands that look after the templates, the folder they live in, and what send takes."
            note="that’s all of it"
            items={PROPERTY_GROUPS}
          />
          <Close
            mascot={false}
            title="Emails go out after the work. Queues are how the work waits."
            back={{ to: '/wires/websocket', label: 'WebSockets' }}
            next={{ to: '/wires/queue', label: 'Queues' }}
          >
            <Link to="/docs/frontend/i18n" className="btn-line">Translations in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

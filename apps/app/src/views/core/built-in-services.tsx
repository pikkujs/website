import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { SERVICE_GROUPS } from './built-in-services-page/content'
import './built-in-services-page/built-in-services.css'

/** A cabinet of labelled drawers, some filled, one pulled open and empty. */
function DrawersArt() {
  const drawers = [
    { x: 64, y: 92, label: 'logger', full: true },
    { x: 200, y: 92, label: 'secrets', full: true },
    { x: 64, y: 168, label: 'queueService', full: true },
    { x: 200, y: 168, label: 'emailService', full: true },
    { x: 64, y: 244, label: 'content', full: true },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="drawT">
      <title id="drawT">A cabinet of drawers labelled logger, secrets, queueService, emailService and content. One drawer, schedulerService, is pulled out and empty.</title>
      <ellipse className="wash" cx="230" cy="210" rx="214" ry="140" />
      <path className="ink ink-fill" d="M48 74 L352 70 L356 340 L52 344 Z" />
      {drawers.map((d) => (
        <g key={d.label}>
          <path className="ink ink-fill" d={`M${d.x} ${d.y} L${d.x + 124} ${d.y - 1} L${d.x + 125} ${d.y + 62} L${d.x + 1} ${d.y + 63} Z`} />
          <path className="ink ink-thin" d={`M${d.x + 10} ${d.y + 12} L${d.x + 114} ${d.y + 11} L${d.x + 114} ${d.y + 32} L${d.x + 10} ${d.y + 33} Z`} />
          <text className="mono bis-label" x={d.x + 62} y={d.y + 26} textAnchor="middle">{d.label}</text>
          <path className={`ink${d.full ? ' ink-clay' : ''}`} d={`M${d.x + 50} ${d.y + 46} C ${d.x + 56} ${d.y + 52}, ${d.x + 70} ${d.y + 52}, ${d.x + 76} ${d.y + 46}`} />
        </g>
      ))}
      {/* the drawer pulled out, empty */}
      <path className="ink ink-thin" d="M200 244 L324 243 L325 306 L201 307 Z" />
      <path className="ink ink-fill" d="M236 262 L452 266 L446 330 L232 326 Z" />
      <path className="ink ink-dash" d="M250 274 L432 278 L428 316 L248 313 Z" />
      <path className="ink ink-thin" d="M236 262 L210 248 M232 326 L206 306" />
      <text className="mono bis-label" x="340" y="300" textAnchor="middle">schedulerService</text>
      <text className="hand" x="384" y="360" textAnchor="middle">empty: that feature is off</text>
    </svg>
  )
}

export default function BuiltInServicesPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Built-in services"
            tagline="The services Pikku looks up by name, and what each one lets you call."
            art={<DrawersArt />}
            note="same key, any backend"
          >
            <Link to="/docs/api" className="btn-ink">Every interface</Link>
            <a href="#services" className="btn-line">See them all</a>
          </Hero>

          <Timeline
            id="services"
            alt
            grouped
            title="Already there, ready to call."
            lede="Name a service in your function and call it. Most are provided by pikku dev; the few that are not say so."
            note="no constructors"
            items={SERVICE_GROUPS}
          />

          <Close
            mascot={false}
            title="Need something these don’t cover? There may be an addon for it."
            back={{ to: '/core/services', label: 'Services' }}
            next={{ to: '/addons', label: 'Addon catalogue' }}
          >
            <Link to="/docs/api" className="btn-line">Service interfaces in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

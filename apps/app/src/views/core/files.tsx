import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, SETTING_GROUPS, STORY } from './files-page/content'
import { FilesFigure } from './files-page/Figure'

/** A photo slipping past a function, which only hands over a ticket, into a drawer labelled shop. */
function UploadArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="fiT">
      <title id="fiT">A function sheet hands a ticket marked signed to a photo of two cups. The photo travels on its own, along a dashed arc that goes around the function, into a drawer labelled shop.</title>
      <ellipse className="wash" cx="240" cy="200" rx="222" ry="156" />
      {/* the function, handing over a ticket */}
      <path className="ink ink-fill" d="M168 60 L318 56 L320 170 L170 174 Z" />
      <text className="mono" x="244" y="96" textAnchor="middle" style={{ fontSize: 14 }}>getUploadURL</text>
      <path className="ink ink-thin" d="M190 124 C 220 123, 256 125, 298 124 M190 146 C 214 145, 244 147, 272 146" />
      <g transform="rotate(-8 140 150)">
        <path className="ink ink-fill ink-clay" d="M92 132 L176 128 L178 162 L94 166 Z" />
        <text className="hand" x="135" y="154" textAnchor="middle">signed</text>
      </g>
      {/* the photo */}
      <g transform="rotate(5 96 268)">
        <path className="ink ink-fill" d="M40 222 L150 218 L152 312 L42 316 Z" />
        <path className="ink ink-thin" d="M58 288 C 70 262, 84 262, 92 280 C 100 262, 118 262, 130 288 M54 296 L138 294" />
        <circle className="ink ink-thin" cx="124" cy="242" r="8" />
      </g>
      {/* its own way round, into the drawer */}
      <path className="ink ink-dash ink-clay" d="M150 262 C 200 330, 280 340, 330 300" />
      <path className="ink ink-clay" d="M318 296 L332 300 L326 314" />
      <path className="ink ink-fill" d="M332 236 L444 232 L446 336 L334 340 Z" />
      <path className="ink ink-thin" d="M346 300 L432 297 L433 326 L347 329 Z M378 312 L402 311" />
      <text className="mono" x="389" y="270" textAnchor="middle">shop</text>
      <text className="hand" x="240" y="384" textAnchor="middle">around the function, not through it</text>
    </svg>
  )
}

export default function FilesPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Files"
            tagline="Uploads go from the browser straight to storage, on a URL your function signs. The function decides who may upload or read, and keeps the key."
            art={<UploadArt />}
            note="on disk, S3 or Backblaze B2"
          >
            <Link to="/docs/api/content-service" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Follow one photo from the back office to the catalogue."
            lede="Staff upload a photo of the cappuccino cups. A function signs a URL for it, the browser sends the file there, and a second function puts the photo on the item."
          >
            <FilesFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="A photo for the cappuccino cups."
            lede="From the bucket in the config to a photo on the catalogue card, and the private files that work the same way."
            note="follow the photo down"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="Buckets, methods and where the files live."
            lede="What pikku.config.json takes, what the content service does, and the stores that implement it."
            note="every one in the shop"
            items={SETTING_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="The function signs and decides. The file goes straight to storage.">
            <Link to="/core/built-in-services" className="btn-line">The other built-in services</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

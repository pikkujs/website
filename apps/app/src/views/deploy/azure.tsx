import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { PROPERTY_GROUPS, STORY } from './azure-page/content'
import { AzureFigure } from './azure-page/Figure'

/** A slightly wonky box, as if drawn freehand. */
const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} L${x + w} ${y} L${x + w - 1} ${y + h} L${x + 1} ${y + h - 1} Z`

/** Three triggers, a route, a queue and a clock, each written as one line of code inside a Function App box. */
function AzureHeroArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="azureT">
      <title id="azureT">A Function App drawn as a large box with three lines of code inside it, app.http, app.storageQueue and app.timer. An arrow, a queue and a clock outside the box each point to their line.</title>
      <ellipse className="wash" cx="250" cy="236" rx="214" ry="134" />
      {/* the function app */}
      <path className="ink ink-fill ink-clay" d={box(150, 96, 296, 252)} />
      <text className="hand" x="298" y="380" textAnchor="middle">your Function App</text>
      {/* the three registrations */}
      <path className="ink ink-fill" d={box(172, 130, 252, 48)} />
      <text className="mono" x="190" y="159">app.http(…)</text>
      <path className="ink ink-fill" d={box(172, 198, 252, 48)} />
      <text className="mono" x="190" y="227">app.storageQueue(…)</text>
      <path className="ink ink-fill" d={box(172, 266, 252, 48)} />
      <text className="mono" x="190" y="295">app.timer(…)</text>
      {/* what triggers them */}
      <path className="ink" d="M40 154 L132 155 M120 145 L133 155 L120 165" />
      <text className="hand" x="40" y="138">a request</text>
      <path className="ink ink-thin" d="M40 212 L120 211 M40 232 L120 233 M60 212 L61 232 M80 212 L81 232 M100 212 L101 232" />
      <path className="ink ink-clay ink-dash" d="M124 222 L148 223" />
      <text className="hand" x="40" y="200">a message</text>
      <circle className="ink ink-fill" cx="80" cy="292" r="22" />
      <path className="ink" d="M80 278 L81 292 L92 298" />
      <path className="ink ink-clay ink-dash" d="M104 291 L148 290" />
      <text className="hand" x="80" y="338" textAnchor="middle">a schedule</text>
    </svg>
  )
}

export default function AzureDeployPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Azure Functions"
            tagline="Pikku writes Azure Functions v4 code, every trigger registered in code, ready to publish with Azure’s own tools. In beta."
            art={<AzureHeroArt />}
            note="plain code you can open"
          >
            <Link to="/docs/runtimes/azure-functions" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Your wirings become Azure triggers."
            lede="Take the shop’s morning report. For Azure, the build registers it as a timer in generated code, with the settings files beside it, ready for you to publish."
          >
            <AzureFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Follow one build to Azure."
            lede="What the build does, in order, and what each kind of wiring becomes."
            note="follow the build down"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="With the usual commands, and your own Function App."
            lede="What you run, what you set in pikku.config.json, and what the generated code expects to find."
            note="nothing is created for you"
            items={PROPERTY_GROUPS}
          />
          <Close mascot={false} title="Azure runs it. Your code stays the same.">
            <Link to="/docs/runtimes/azure-functions" className="btn-line">Azure in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Limits } from '@/components/Story/Limits'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { LIMITS, SETTINGS, STORY } from './azure-page/content'

/** A slightly wonky box, as if drawn freehand. */
const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} L${x + w} ${y} L${x + w - 1} ${y + h} L${x + 1} ${y + h - 1} Z`

/** Three triggers, a route, a queue and a clock, each written as one line of code inside a Function App box. */
function AzureHeroArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="azureT">
      <title id="azureT">A Function App drawn as a large box with three lines of code inside it, app.http, app.storageQueue and app.timer. An arrow, a queue and a clock outside the box each point to their line. The Pikku chameleon sits on top of the box.</title>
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
      <Pk x={360} y={40} width={64} height={64} color="var(--color-clay)" />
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
            title="It starts with the same units."
            lede="Functions are grouped by the services they use and each group is generated and bundled on its own, as for every cloud. For Azure, each unit ends as an entry file that registers its triggers in code."
            note="build here, publish there"
          >
            <Flow
              title="How functions become Azure Functions"
              stages={[
                { title: 'Your functions', lines: ['cancelOrder', 'dailySalesReport', 'sendOrderConfirmation'], mono: true },
                { title: 'Units', via: 'grouped', chips: ['by shared services', 'by tag or route', 'or one each'] },
                { title: 'v4 entries', main: true, via: 'written', lines: ['plus host.json and local.settings.json'] },
                { title: 'Your Function App', via: 'publish', chips: ['HTTP', 'Storage Queues', 'Timers', 'Web PubSub'] },
              ]}
              note="the frontend is hosted elsewhere"
            />
          </HowItWorks>
          <ScrollStory
            id="what-it-does"
            title="Then every wiring becomes a trigger."
            lede="What the build does, in order, and what each kind of wiring becomes in the generated code."
            note="scroll, the words follow"
            items={STORY}
          />
          <ScrollStory
            id="settings"
            alt
            variant="list"
            title="With the usual commands, and a few files to fill in."
            lede="What you run, what you set in pikku.config.json, and what the generated code expects from Azure."
            note="names only, never values"
            items={SETTINGS}
          />
          <section id="limits" className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} more={{ to: '/docs/runtimes/azure-functions', label: 'The Azure Functions docs' }} />
            </div>
          </section>
          <Close title="Or keep it all in one file, on a machine you choose.">
            <Link to="/deploy/standalone" className="btn-ink">Standalone</Link>
            <Link to="/deploy/cloudflare" className="btn-line">Cloudflare</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

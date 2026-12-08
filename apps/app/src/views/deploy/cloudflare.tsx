import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Limits } from '@/components/Story/Limits'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { LIMITS, SETTINGS, STORY } from './cloudflare-page/content'

/** A slightly wonky box, as if drawn freehand. */
const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} L${x + w} ${y} L${x + w - 1} ${y + h} L${x + 1} ${y + h - 1} Z`

/** A cloud holding several small Workers, joined by threads, one fed by a queue and one by a clock. */
function CloudflareHeroArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="cloudflareT">
      <title id="cloudflareT">A large cloud holding four small Worker boxes joined by dashed threads. A queue feeds one Worker, a clock triggers another, and the Pikku chameleon sits on the Worker in the middle.</title>
      <ellipse className="wash" cx="240" cy="230" rx="214" ry="130" />
      {/* the cloud */}
      <path className="ink" d="M78 312 C 30 310, 22 250, 70 236 C 52 180, 116 150, 150 176 C 166 108, 270 96, 296 160 C 330 120, 410 140, 400 204 C 456 210, 462 300, 404 312 Z" />
      {/* workers */}
      <path className="ink ink-fill" d={box(86, 232, 96, 56)} />
      <text className="mono" x="134" y="265" textAnchor="middle">checkout</text>
      <path className="ink ink-fill ink-clay" d={box(196, 196, 104, 64)} />
      <text className="mono" x="274" y="234" textAnchor="middle">orders</text>
      <path className="ink ink-fill" d={box(316, 238, 92, 54)} />
      <text className="mono" x="362" y="270" textAnchor="middle">email</text>
      <path className="ink ink-fill" d={box(200, 140, 96, 40)} />
      <text className="mono" x="248" y="165" textAnchor="middle">mcp</text>
      {/* service bindings */}
      <path className="ink ink-clay ink-dash" d="M182 258 C 188 250, 190 240, 196 236 M300 236 C 310 240, 314 250, 318 256 M248 180 C 249 186, 247 190, 248 196" />
      {/* a queue feeding the email worker */}
      <path className="ink" d="M340 350 L420 349 M340 368 L420 369" />
      <path className="ink ink-thin" d="M356 350 L357 368 M376 350 L377 368 M396 350 L397 368" />
      <path className="ink ink-clay" d="M380 348 C 382 330, 370 310, 364 296" />
      <text className="hand" x="380" y="392" textAnchor="middle">queue</text>
      {/* a clock on the checkout worker */}
      <circle className="ink ink-fill" cx="74" cy="352" r="22" />
      <path className="ink" d="M74 338 L75 352 L86 358" />
      <path className="ink ink-clay ink-dash" d="M92 336 C 104 320, 116 306, 124 292" />
      <text className="hand" x="74" y="392" textAnchor="middle">cron</text>
      <text className="hand" x="248" y="72" textAnchor="middle">one Worker per unit</text>
      <Pk x={200} y={210} width={38} height={38} color="var(--color-clay)" />
    </svg>
  )
}

export default function CloudflareDeployPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Cloudflare"
            tagline="Your API, cut into Workers that each carry only what they use, with their queues, crons and databases created for you."
            art={<CloudflareHeroArt />}
            note="one command, then it is live"
          >
            <Link to="/docs/runtimes/cloudflare-functions" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="It starts by cutting the API into units."
            lede="Pikku reads which services each function uses and groups the functions that need the same ones. Each group is generated, checked and bundled on its own, then deployed as its own Worker."
            note="small Workers, nothing extra"
          >
            <Flow
              title="How functions become Workers"
              stages={[
                { title: 'Your functions', lines: ['cancelOrder', 'dailySalesReport', 'sendOrderConfirmation'], mono: true },
                { title: 'Units', via: 'grouped', chips: ['by shared services', 'by tag or route', 'or one each'] },
                { title: 'Bundles', via: 'trimmed', lines: ['each holds only what its functions reach'] },
                { title: 'Workers', main: true, via: 'apply', chips: ['queues', 'cron triggers', 'D1', 'R2', 'service bindings'] },
              ]}
              note="the frontend is hosted elsewhere"
            />
          </HowItWorks>
          <ScrollStory
            id="what-it-does"
            title="Then one command builds it and puts it live."
            lede="Everything pikku deploy apply does for Cloudflare, in the order it does it."
            note="scroll, the words follow"
            items={STORY}
          />
          <ScrollStory
            id="settings"
            alt
            variant="list"
            title="With a few commands, and two keys."
            lede="What you run, what you set in pikku.config.json, what your account needs, and what each kind of wiring turns into."
            note="the rest is in your code"
            items={SETTINGS}
          />
          <section id="limits" className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} more={{ to: '/docs/runtimes/cloudflare-functions', label: 'The Cloudflare docs' }} />
            </div>
          </section>
          <Close title="Rather run it on Lambda? The same units go to AWS.">
            <Link to="/deploy/serverless" className="btn-ink">AWS Lambda</Link>
            <Link to="/core/treeshaking" className="btn-line">Targeted deploys</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

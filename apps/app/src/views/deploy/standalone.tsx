import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Limits } from '@/components/Story/Limits'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { LIMITS, SETTINGS, STORY } from './standalone-page/content'

/** A slightly wonky box, as if drawn freehand. */
const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} L${x + w} ${y} L${x + w - 1} ${y + h} L${x + 1} ${y + h - 1} Z`

/** One file, cut open to show what is packed inside, carried over to a small machine where the chameleon waits. */
function StandaloneHeroArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="standaloneT">
      <title id="standaloneT">One file opened up to show the API, the web app, the cron and queue workers and the SQLite database packed inside it, with a dashed arrow carrying it to a small machine that the Pikku chameleon sits on.</title>
      <ellipse className="wash" cx="230" cy="312" rx="210" ry="70" />
      {/* the file, with a folded corner */}
      <path className="ink ink-fill ink-clay" d="M34 40 L196 38 L236 78 L234 352 L36 351 Z" />
      <path className="ink ink-clay" d="M196 39 L197 78 L235 79" />
      <text className="mono" x="54" y="68">your-app</text>
      {/* what is packed inside */}
      <path className="ink ink-fill" d={box(56, 96, 158, 46)} />
      <text className="label" x="72" y="124">API <tspan style={{ fontWeight: 400 }}>· every function</tspan></text>
      <path className="ink ink-fill" d={box(56, 156, 158, 46)} />
      <text className="label" x="72" y="184">web app <tspan style={{ fontWeight: 400 }}>· your dist</tspan></text>
      <path className="ink ink-fill" d={box(56, 216, 158, 46)} />
      <text className="label" x="72" y="244">cron · queues</text>
      <path className="ink ink-fill" d={box(56, 276, 158, 46)} />
      <text className="label" x="72" y="304">SQLite or Postgres</text>
      {/* carried across */}
      <path className="ink ink-clay ink-dash" d="M248 206 C 290 168, 330 170, 352 214" />
      <path className="ink ink-clay" d="M342 206 L353 216 L357 202" />
      <text className="hand" x="300" y="160" textAnchor="middle">copy it, run it</text>
      {/* the machine */}
      <path className="ink ink-fill" d={box(300, 250, 150, 96)} />
      <path className="ink ink-thin" d="M318 274 L432 273 M318 292 L432 293 M318 310 L392 309" />
      <path className="ink" d="M420 326 L424 327 M406 326 L410 327" />
      <text className="hand" x="375" y="378" textAnchor="middle">any machine</text>
      <Pk x={336} y={186} width={66} height={66} color="var(--color-clay)" />
    </svg>
  )
}

export default function StandaloneDeployPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Standalone"
            tagline="Your API, your web app and its database, compiled into one file you copy to a machine and run."
            art={<StandaloneHeroArt />}
            note="no cloud account needed"
          >
            <Link to="/docs/deploy" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="It starts with the whole project."
            lede="One command takes every function, the web app you already built and your migrations, bundles them as one unit and compiles that into a single Bun executable. The same binary can also ride inside your desktop app."
            note="one command, one file"
          >
            <Flow
              title="How a project becomes one binary"
              stages={[
                { title: 'Your project', chips: ['functions', 'built web app', 'migrations'] },
                { title: 'pikku deploy apply', lines: ['--provider standalone'], mono: true, via: 'run' },
                { title: 'One bundle', lines: ['every function in one unit, only the code it reaches'], via: 'bundles' },
                { title: 'One binary', main: true, chips: ['on a server', 'in a desktop app'], via: 'compiles' },
              ]}
              note="the web app is built by you, then carried inside"
            />
          </HowItWorks>
          <ScrollStory
            id="what-it-does"
            title="Then it packs everything, and runs it in one process."
            lede="What happens when you run the build, in order, and what the binary does once it is on a machine."
            note="scroll, the words follow"
            items={STORY}
          />
          <ScrollStory
            id="settings"
            alt
            variant="list"
            title="With a handful of settings."
            lede="What you pass when you build, what you set in pikku.config.json, and what the machine running it reads from its environment."
            note="most have good defaults"
            items={SETTINGS}
          />
          <section id="limits" className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} more={{ to: '/docs/deploy', label: 'The deploy docs' }} />
            </div>
          </section>
          <Close title="Or put the API in the cloud, one Worker per part.">
            <Link to="/deploy/cloudflare" className="btn-ink">Cloudflare</Link>
            <Link to="/core/apps" className="btn-line">Web, desktop and mobile apps</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

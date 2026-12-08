import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Limits } from '@/components/Story/Limits'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { LIMITS, SETTINGS, STORY } from './serverless-page/content'

/** A slightly wonky box, as if drawn freehand. */
const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} L${x + w} ${y} L${x + w - 1} ${y + h} L${x + 1} ${y + h - 1} Z`

/** A written sheet, serverless.yml, with threads running from its lines to three Lambdas: one behind a route, one on a queue, one on a clock. */
function ServerlessHeroArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="serverlessT">
      <title id="serverlessT">A sheet of paper labelled serverless.yml with dashed threads running from its lines to three Lambda boxes: one behind an HTTP route, one fed by a queue and one triggered by a clock. The Pikku chameleon holds the sheet.</title>
      <ellipse className="wash" cx="250" cy="220" rx="210" ry="150" />
      {/* the sheet */}
      <path className="ink ink-fill ink-clay" d="M40 56 L196 52 L200 346 L44 350 Z" />
      <text className="mono" x="58" y="84">serverless.yml</text>
      <path className="ink ink-thin" d="M58 112 L152 111 M72 134 L176 135 M72 156 L150 155 M58 188 L140 189 M72 210 L178 209 M58 242 L132 243 M72 264 L168 263 M72 286 L144 287" />
      {/* threads to the lambdas */}
      <path className="ink ink-clay ink-dash" d="M180 135 C 230 130, 250 104, 290 98 M182 210 C 230 210, 250 200, 290 200 M172 264 C 220 270, 250 296, 290 302" />
      {/* lambdas */}
      <path className="ink ink-fill" d={box(292, 70, 116, 56)} />
      <text className="fn" x="318" y="108" style={{ fontSize: 26 }}>λ</text>
      <text className="label" x="342" y="104">route</text>
      <path className="ink ink-fill" d={box(292, 172, 116, 56)} />
      <text className="fn" x="318" y="210" style={{ fontSize: 26 }}>λ</text>
      <text className="label" x="342" y="206">queue</text>
      <path className="ink ink-fill" d={box(292, 274, 116, 56)} />
      <text className="fn" x="318" y="312" style={{ fontSize: 26 }}>λ</text>
      <text className="label" x="342" y="308">cron</text>
      {/* what feeds them */}
      <path className="ink" d="M430 92 L460 93 M452 86 L461 93 L452 100" />
      <path className="ink ink-thin" d="M424 192 L462 191 M424 208 L462 209 M437 192 L438 208 M450 192 L451 208" />
      <circle className="ink ink-fill" cx="442" cy="302" r="17" />
      <path className="ink" d="M442 291 L443 302 L451 307" />
      <text className="hand" x="122" y="384" textAnchor="middle">written for you</text>
      <Pk x={150} y={300} width={60} height={60} color="var(--color-clay)" />
    </svg>
  )
}

export default function ServerlessDeployPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="AWS Lambda"
            tagline="Pikku writes the serverless.yml and a small bundle per Lambda. The Serverless Framework ships them. In beta."
            art={<ServerlessHeroArt />}
            note="you read it before it ships"
          >
            <Link to="/docs/runtimes/aws-lambda" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="It starts with the same units."
            lede="Functions are grouped by the services they use, and each group is generated and bundled on its own, exactly as for Cloudflare. For AWS, the build ends in one serverless.yml that you deploy with the Serverless Framework."
            note="build here, ship there"
          >
            <Flow
              title="How functions become Lambdas"
              stages={[
                { title: 'Your functions', lines: ['cancelOrder', 'dailySalesReport', 'sendOrderConfirmation'], mono: true },
                { title: 'Units', via: 'grouped', chips: ['by shared services', 'by tag or route', 'or one each'] },
                { title: 'serverless.yml', main: true, via: 'written', lines: ['plus one bundle per Lambda'] },
                { title: 'AWS', via: 'deploy', chips: ['Lambda', 'HTTP API', 'SQS', 'EventBridge', 'WebSocket API', 'S3'] },
              ]}
              note="the frontend is hosted elsewhere"
            />
          </HowItWorks>
          <ScrollStory
            id="what-it-does"
            title="Then every wiring finds its AWS service."
            lede="What the build does, in order, and what each kind of wiring becomes in the file."
            note="scroll, the words follow"
            items={STORY}
          />
          <ScrollStory
            id="settings"
            alt
            variant="list"
            title="With the usual commands, and a file you can read."
            lede="What you run, what you set in pikku.config.json, and the parts of serverless.yml worth knowing about."
            note="all of it plain YAML"
            items={SETTINGS}
          />
          <section id="limits" className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} more={{ to: '/docs/runtimes/aws-lambda', label: 'The AWS Lambda docs' }} />
            </div>
          </section>
          <Close title="On Azure instead? The same units become Functions.">
            <Link to="/deploy/azure" className="btn-ink">Azure Functions</Link>
            <Link to="/deploy/standalone" className="btn-line">Or one binary</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

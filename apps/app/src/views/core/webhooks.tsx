import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { GOTCHAS, SETTING_GROUPS, STORY } from './webhooks-page/content'
import { WebhooksFigure } from './webhooks-page/Figure'

/** A hook on a line: one envelope swinging in on the left, another going out on the right, both sealed. */
function HookArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="whT">
      <title id="whT">A hook hangs from a line. A sealed envelope arrives on it from the left, and another sealed envelope leaves on the right, with a dashed loop showing it can come round again.</title>
      <ellipse className="wash" cx="240" cy="210" rx="214" ry="150" />
      <path className="ink" d="M40 62 C 160 56, 320 66, 444 58" />
      {/* the hook */}
      <path className="ink" d="M240 62 L241 112" />
      <circle className="ink ink-fill" cx="241" cy="118" r="7" />
      <path className="ink ink-clay" d="M241 125 L242 196 C 243 236, 196 238, 194 204 L198 192" style={{ strokeWidth: 5 }} />
      {/* coming in */}
      <g transform="rotate(10 104 196)">
        <path className="ink ink-fill" d="M46 158 L164 154 L166 232 L48 236 Z" />
        <path className="ink" d="M47 159 L106 202 L165 155" />
        <circle className="ink ink-fill ink-clay" cx="106" cy="204" r="12" />
      </g>
      <path className="ink ink-clay" d="M172 214 C 182 218, 190 220, 200 220 M188 212 L200 220 L188 228" />
      <text className="hand" x="104" y="290" textAnchor="middle">in, checked</text>
      {/* going out */}
      <g transform="rotate(-8 374 196)">
        <path className="ink ink-fill" d="M316 158 L434 154 L436 232 L318 236 Z" />
        <path className="ink" d="M317 159 L376 202 L435 155" />
        <circle className="ink ink-fill ink-clay" cx="376" cy="204" r="12" />
      </g>
      <path className="ink ink-clay" d="M256 210 C 272 212, 288 210, 306 206 M294 199 L307 206 L295 214" />
      <path className="ink ink-thin ink-dash" d="M436 250 C 452 300, 330 320, 318 262" />
      <text className="hand" x="376" y="310" textAnchor="middle">out, signed</text>
      <text className="hand" x="240" y="360" textAnchor="middle">and tried again</text>
    </svg>
  )
}

export default function WebhooksPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Webhooks"
            tagline="Take Stripe’s in through a queue. Send your own, signed and tried again until they land."
            art={<HookArt />}
            note="answered before your code runs"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>
          <HowItWorks
            title="Take one paid order."
            lede="Stripe tells the shop that order o_42 is paid. The shop checks the signature, queues the event and answers, marks the order paid from the queue, then tells the warehouse with a signed order.paid of its own."
          >
            <WebhooksFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Here is that order, from Stripe’s POST to the warehouse."
            lede="Taking the event in, then sending one out."
            note="follow o_42"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="Coming in, going out."
            lede="A source of your own, the commands that register sources, what send takes, and the config every send shares."
            note="that’s all of it"
            items={SETTING_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close
            mascot={false}
            title="Webhooks run for you. Next, the emails your shop sends."
          >
            <Link to="/wires/trigger" className="btn-line">Triggers</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

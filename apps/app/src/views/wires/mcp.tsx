import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, STORY } from './mcp-page/content'
import { McpFigure } from './mcp-page/Figure'

/** A menu card of tools, resources and prompts, plugged in at /mcp. */
function MenuArt() {
  const sections = [
    { y: 112, head: 'tools', items: ['getItemForAI', 'update_stock'] },
    { y: 196, head: 'resources', items: ['shop://items/{itemId}'] },
    { y: 258, head: 'prompts', items: ['product_recommendation'] },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="menuT">
      <title id="menuT">A menu card headed /mcp lists tools, resources and prompts from the online shop. A plug on a cable leads into it from the left.</title>
      <ellipse className="wash" cx="270" cy="200" rx="200" ry="160" />
      <g transform="rotate(3 290 200)">
        <path className="ink ink-fill" d="M180 38 L432 42 L428 352 L184 348 Z" />
        <path className="ink" d="M184 80 C 260 77, 350 81, 430 78" />
        <text className="mono" x="306" y="68" textAnchor="middle" style={{ fontSize: 17 }}>/mcp</text>
        {sections.map((s) => (
          <g key={s.head}>
            <text className="hand hand-pig" x="202" y={s.y}>{s.head}</text>
            {s.items.map((it, i) => (
              <g key={it}>
                <path className="ink ink-thin ink-clay" d={`M206 ${s.y + 18 + i * 22} L213 ${s.y + 13 + i * 22} L212 ${s.y + 21 + i * 22} Z`} />
                <text className="mono" x="222" y={s.y + 22 + i * 22} style={{ fontSize: 12.5 }}>{it}</text>
              </g>
            ))}
          </g>
        ))}
        <path className="ink ink-thin ink-dash" d="M204 312 C 280 309, 350 313, 410 310" />
      </g>
      <path className="ink ink-clay" d="M14 236 C 60 250, 90 196, 132 206" />
      <path className="ink ink-fill" d="M130 192 L160 190 L162 224 L132 226 Z" />
      <path className="ink" d="M161 198 L180 197 M161 216 L181 215" />
      <text className="hand" x="70" y="290" textAnchor="middle">an AI client</text>
    </svg>
  )
}

export default function MCPPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="MCP"
            tagline="Give an AI a menu of your functions."
            art={<MenuArt />}
            note="tools, resources and prompts"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>
          <HowItWorks
            title="Your functions, on an AI client’s menu."
            lede="Someone asks their assistant whether a mug is in stock. The shop offers getItemForAI as a tool, so the assistant can look instead of guessing."
          >
            <McpFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Follow one tool call."
            lede="A tools/call over HTTP, in the order it is handled, from the menu the client reads to the answer it gets."
            note="follow the call down"
            items={STORY}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="Tools, resources and prompts. Here is all you can set."
            lede="On each kind of entry, inside the function, around each call and on the server."
            note="a description is what the model reads"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="The model asks, and your own rules still apply.">
            <Link to="/wires/agent" className="btn-line">AI agents</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

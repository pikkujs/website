import React from 'react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { Limits } from '@/components/Story/Limits'
import { LIMITS, PROPERTIES, STORY } from './mcp-page/content'
import './mcp-page/mcp.css'

/** A menu card of tools, resources and prompts, plugged in at /mcp, with the chameleon holding it out. */
function MenuArt() {
  const sections = [
    { y: 112, head: 'tools', items: ['getItemForAI', 'update_stock'] },
    { y: 196, head: 'resources', items: ['shop://items/{itemId}'] },
    { y: 258, head: 'prompts', items: ['product_recommendation'] },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="menuT">
      <title id="menuT">A menu card headed /mcp lists tools, resources and prompts from the online shop. A plug on a cable leads into it from the left, and the Pikku chameleon holds the card out.</title>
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
      <Pk x={70} y={60} width={92} height={92} color="var(--color-clay)" />
    </svg>
  )
}

const KINDS = [
  { kind: 'Tools', does: 'The model calls them to act.', example: 'getItemForAI', how: 'pikkuMCPToolFunc, or mcp: true on a function you already have' },
  { kind: 'Resources', does: 'The model reads them by URI.', example: 'shop://items/{itemId}', how: 'wireMCPResource with a URI template' },
  { kind: 'Prompts', does: 'A person picks one to start a conversation.', example: 'product_recommendation', how: 'wireMCPPrompt with a name' },
]
const HOSTS = ['Node', 'Bun', 'Cloudflare Workers']

function Menu() {
  return (
    <figure className="sh-figure sh-menu">
      <ul className="sh-menu-kinds" aria-label="What an MCP client is offered">
        {KINDS.map((k) => (
          <li key={k.kind} className="sh-menu-kind">
            <h3 className="display">{k.kind}</h3>
            <p>{k.does}</p>
            <code>{k.example}</code>
            <p className="sh-menu-how">{k.how}</p>
          </li>
        ))}
      </ul>
      <div className="sh-menu-run" aria-hidden="true">
        <span className="note">whichever it picks, the same function runs, with the same checks</span>
      </div>
      <div className="sh-menu-core">
        <Pk size={40} color="var(--color-clay)" />
        <strong className="display">your functions</strong>
      </div>
      <div className="sh-hosts">
        <p className="note">served over HTTP at /mcp, on</p>
        <ul className="sh-chips">
          {HOSTS.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <p className="note">or over stdio, for a client on the same machine</p>
      </div>
    </figure>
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
            <Link to="/docs/wiring/mcp" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Put the shop on the menu, and any AI client can use it."
            lede="The Model Context Protocol lets an AI client such as a desktop assistant or an editor ask a server what it offers, then use it. The online-shop template offers three kinds of thing. Each is a Pikku function underneath, so a tool call is checked exactly like a request from the web app."
            note="no second copy of your logic"
          >
            <Menu />
          </HowItWorks>
          <ScrollStory
            id="what-it-does"
            title="Here is one tool call, start to finish."
            lede="A client asks the shop for an item over HTTP. This is what happens, in order, from the menu to the answer."
            note="scroll, and follow the call"
            items={STORY}
          />
          <ScrollStory
            id="properties"
            alt
            variant="list"
            title="A description is all a tool needs. Here is the rest."
            lede="Settings for tools, resources and prompts, what a function can do while it runs, and how the server is set up."
            note="most of it is optional"
            items={PROPERTIES}
          />
          <section className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} />
            </div>
          </section>
          <Close title="Other people’s agents can use it now. So can yours.">
            <Link to="/wires/agent" className="btn-ink">Next: AI agents</Link>
            <Link to="/docs/wiring/mcp" className="btn-line">MCP in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

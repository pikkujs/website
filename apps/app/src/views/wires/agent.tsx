import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, RUN } from './agent-page/content'
import { AgentFigure } from './agent-page/Figure'

/** A message arrives, the agent thinks, and reaches for a shelf of tools. */
function AgentArt() {
  const tools = [
    { y: 92, label: 'listItems' },
    { y: 160, label: 'getOrder' },
    { y: 228, label: 'agent' },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="agentT">
      <title id="agentT">A speech bubble asking a question, an agent drawn as a box in the middle, and a shelf of tools labelled listItems, getOrder and agent, with arrows going back and forth between the agent and the shelf.</title>
      <ellipse className="wash" cx="230" cy="200" rx="200" ry="150" />
      <path className="ink ink-fill" d="M20 40 L176 36 L178 104 L76 108 L52 132 L56 108 L22 108 Z" />
      <text className="hand" x="98" y="80" textAnchor="middle">where is my order?</text>
      <path className="ink ink-fill" d="M316 66 L460 64 L462 300 L318 302 Z" />
      {tools.map((t) => (
        <g key={t.label}>
          <path className="ink ink-fill" d={`M332 ${t.y} L446 ${t.y - 1} L447 ${t.y + 46} L333 ${t.y + 47} Z`} />
          <text className="mono" x="390" y={t.y + 29} textAnchor="middle">{t.label}</text>
        </g>
      ))}
      {/* the agent */}
      <path className="ink ink-fill ink-clay" d="M120 168 L256 164 L258 288 L122 292 Z" />
      <path className="ink ink-clay" d="M188 166 L189 142 M180 140 C 180 130, 198 130, 198 140 C 198 150, 180 150, 180 140" />
      <path className="ink" d="M156 206 C 156 196, 170 196, 170 206 C 170 216, 156 216, 156 206 M208 205 C 208 195, 222 195, 222 205 C 222 215, 208 215, 208 205" />
      <text className="hand" x="189" y="260" textAnchor="middle">agent</text>
      <path className="ink ink-thin" d="M98 118 C 118 130, 132 144, 140 162 M130 154 L141 163 L142 149" />
      <path className="ink ink-clay" d="M262 196 C 284 184, 296 176, 312 170 M302 162 L314 170 L302 178" />
      <path className="ink ink-clay" d="M312 236 C 296 244, 282 248, 262 252 M272 244 L260 252 L272 260" />
      <text className="hand" x="288" y="226" textAnchor="middle">step</text>
      <path className="ink ink-thin" d="M30 340 C 150 334, 330 346, 460 338" />
      <text className="hand" x="240" y="376" textAnchor="middle">same checks on every tool call</text>
    </svg>
  )
}

export default function AgentPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="AI agents"
            tagline="An agent is a function that picks other functions."
            art={<AgentArt />}
            note="same functions, same rules"
          >
            <Link to="/docs/wiring/ai-agents" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="An agent is a model that may call your functions."
            lede="The shop assistant helps people find things and manage their basket. Asked for a USB hub, it calls the same listItems the web app calls, as the person asking."
          >
            <AgentFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Follow one run."
            lede="From the message to the saved answer, in the order Pikku does it."
            note="follow the run down"
            items={RUN}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="A goal and a model are required. The rest shapes it."
            lede="What it is, how it thinks, what it can use and remember, who may run it, and what grades it."
            note="most of it is optional"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="Your functions are the tools. Their rules come with them.">
            <Link to="/docs/wiring/ai-agents" className="btn-line">Agents in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

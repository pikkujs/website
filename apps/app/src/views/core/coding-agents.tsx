import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { JumpBar } from '@/components/Story/JumpBar'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { COMMAND_GROUPS, GOTCHAS, STORY } from './coding-agents-page/content'
import { CodingAgentsFigure } from './coding-agents-page/Figure'

/** A terminal asking the project a question, and the answer written back as a small map of the shop. */
function MapArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="agT">
      <title id="agT">A terminal with the command pikku meta grep restock, and beside it the answer drawn as a small map: the restockAlert table joined to the functions requestRestockAlert and listDueRestockAlerts, and a scheduled task.</title>
      <ellipse className="wash" cx="240" cy="200" rx="222" ry="156" />
      {/* the terminal */}
      <g transform="rotate(-3 140 150)">
        <path className="ink ink-fill" d="M30 62 L250 58 L252 214 L32 218 Z" />
        <path className="ink" d="M30 88 L251 84" />
        <path className="ink ink-clay" d="M46 114 L58 122 L46 130" />
        <text className="mono" x="68" y="128" style={{ fontSize: 14 }}>pikku meta grep</text>
        <text className="mono" x="68" y="152" style={{ fontSize: 14 }}>restock</text>
        <path className="ink ink-thin" d="M46 182 L150 180" />
      </g>
      {/* the answer, as a map */}
      <path className="ink ink-clay" d="M246 170 C 270 180, 280 196, 288 214 M276 206 L290 218 L292 200" />
      <path className="ink ink-fill" d="M300 210 L446 206 L448 248 L302 252 Z" />
      <text className="mono" x="374" y="235" textAnchor="middle" style={{ fontSize: 14 }}>restockAlert</text>
      <path className="ink ink-thin" d="M330 252 L250 300 M420 250 L420 300" />
      <path className="ink ink-fill" d="M150 300 L330 296 L331 332 L151 336 Z" />
      <text className="mono" x="240" y="320" textAnchor="middle" style={{ fontSize: 12 }}>requestRestockAlert</text>
      <path className="ink ink-fill" d="M350 300 L466 297 L467 333 L351 336 Z" />
      <text className="mono" x="408" y="320" textAnchor="middle" style={{ fontSize: 12 }}>listDue…</text>
      <text className="hand" x="240" y="380" textAnchor="middle">read from your source, every time</text>
    </svg>
  )
}

const JUMPS = [
  { id: 'how-it-works', label: 'How it works' },
  { id: 'what-it-does', label: 'A task' },
  { id: 'commands-learn', label: 'Learn' },
  { id: 'commands-read', label: 'Read' },
  { id: 'commands-track', label: 'Track' },
  { id: 'commands-remember', label: 'Remember' },
]

const GROUPS = COMMAND_GROUPS.map((g, i) => ({ ...g, anchor: ['commands-learn', 'commands-read', 'commands-track', 'commands-remember'][i] }))

export default function CodingAgentsPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Built for coding agents"
            tagline="Your coding agent learns Pikku from skills that ship with the CLI, reads your project through the pikku command, and works from a queue of changes that are only done when the build passes."
            art={<MapArt />}
            note="skills, meta, graph, changes"
          >
            <Link to="/docs/pikku-cli" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <JumpBar label="Sections of this page" items={JUMPS} />
          <HowItWorks
            title="Follow one task from the queue to done."
            lede="The agent gets the framework from skills, the project from pikku meta, and the task from pikku changes. Each answer is read from what is installed and what is in your source."
          >
            <CodingAgentsFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Email shoppers when the decaf is back."
            lede="The shop keeps restock requests but sends nothing yet. This is the task an agent is given, and every command it runs."
            note="follow change #1"
            items={STORY}
          />
          <Timeline
            id="commands"
            alt
            grouped
            title="The commands an agent uses, and you can too."
            lede="All of them run locally. Only the changes queue of a project linked to Pikku Studio goes over the network."
            note="most take --json"
            items={GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="The agent reads what you would read, and stops where you would.">
            <Link to="/core/function" className="btn-line">What it is writing: functions</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

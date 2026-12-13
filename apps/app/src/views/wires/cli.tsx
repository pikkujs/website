import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, PROPERTY_GROUPS, REMOTE_STORY, STORY } from './cli-page/content'
import { CliFigure } from './cli-page/Figure'
import { RemoteFigure } from './cli-page/RemoteFigure'
import './cli-page/cli.css'

/** A terminal sheet with a typed command and a printed table. */
function TerminalArt() {
  const rows = [
    { y: 214, id: 'item-001', name: 'USB-C Hub', stock: '42' },
    { y: 244, id: 'item-002', name: 'Keyboard', stock: '7' },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="termT">
      <title id="termT">A terminal window. The command shop items --category-slug electronics has been typed at the prompt, and a small table of items with their stock is printed underneath.</title>
      <ellipse className="wash" cx="240" cy="210" rx="215" ry="150" />
      <path className="ink ink-fill" d="M40 96 L438 90 L442 330 L44 336 Z" />
      <path className="ink" d="M41 128 C 160 125, 300 127, 439 122" />
      <circle className="ink ink-thin" cx="64" cy="111" r="6" />
      <circle className="ink ink-thin" cx="86" cy="110" r="6" />
      <circle className="ink ink-thin" cx="108" cy="110" r="6" />
      <text className="mono" x="62" y="164" style={{ fontSize: 15 }}>
        <tspan className="tm-prompt">$</tspan> shop items --category-slug electronics
      </text>
      <text className="mono tm-head" x="62" y="194" style={{ fontSize: 12.5 }}>ID<tspan x="170">NAME</tspan><tspan x="294">STOCK</tspan></text>
      <path className="ink ink-thin" d="M62 201 C 180 199, 300 202, 360 200" />
      {rows.map((r) => (
        <text key={r.id} className="mono" x="62" y={r.y} style={{ fontSize: 12.5 }}>
          {r.id}
          <tspan x="170">{r.name}</tspan>
          <tspan x="294">{r.stock}</tspan>
        </text>
      ))}
      <text className="mono" x="62" y="290" style={{ fontSize: 15 }}>
        <tspan className="tm-prompt">$</tspan>
      </text>
      <path className="ink ink-clay ink-fill" d="M80 278 L92 277 L93 294 L81 295 Z" />
      <text className="hand" x="306" y="370" textAnchor="middle">typed input, printed output</text>
    </svg>
  )
}

export default function CliPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh cl-page">
          <Hero
            title="CLI"
            tagline="Type a word, run a function: on your machine, or on your server as a signed-in user."
            art={<TerminalArt />}
            note="local, or remote over a WebSocket"
          >
            <a href="#how-it-works" className="btn-ink">How it works</a>
          </Hero>
          <HowItWorks
            title="A command line is another way to call a function."
            lede="The shop wires listItems to shop items. Run on your machine, what you type is split into a command and its flags, shaped into the function’s input, checked, run, and printed. Run remotely, the same words go to your server, which does all of that as you."
          >
            <CliFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="Here is one local command, from enter to exit."
            lede="A local run of the shop program, in the order Pikku handles it: your services are built on your machine and the function runs there."
            note="follow the command down"
            items={STORY}
          />
          <HowItWorks
            id="remote"
            title="Or run it on the server, from anywhere."
            lede="A remote program is a small client and a WebSocket channel. The client sends what you typed and prints what comes back; the server parses it, runs the function as the person who signed in, and keeps its services, secrets and database to itself."
            note="only renderers on the laptop"
          >
            <RemoteFigure />
          </HowItWorks>
          <Timeline
            id="remote-run"
            title="Here is one remote command, from sign-in to exit."
            lede="The same shop items, run from a laptop against the deployed shop, in the order the client and the server handle it."
            note="laptop, socket, server, laptop"
            items={REMOTE_STORY}
          />
          <Timeline
            id="properties"
            alt
            grouped
            title="The wiring is one object. Here is everything on it."
            lede="On the program, on each command, on each option, where the program runs, and what a remote run needs."
            note="program and commands are needed"
            items={PROPERTY_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="The same function, at a prompt on your machine or on your server.">
            <Link to="/clients/sdks" className="btn-line">The typed clients</Link>
            <Link to="/cli" className="btn-line">Pikku’s own CLI reference</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

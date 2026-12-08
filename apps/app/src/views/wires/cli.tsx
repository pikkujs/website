import React from 'react'
import { Pk } from '@pikku/theme-brand'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { Flow, HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider, ScrollStory } from '@/components/Story/ScrollStory'
import { Limits } from '@/components/Story/Limits'
import { FLOW, LIMITS, PROPERTIES, STORY } from './cli-page/content'
import './cli-page/cli.css'

/** A terminal sheet with a typed command and a printed table, the chameleon peeking over its edge. */
function TerminalArt() {
  const rows = [
    { y: 214, id: 'item-001', name: 'USB-C Hub', stock: '42' },
    { y: 244, id: 'item-002', name: 'Keyboard', stock: '7' },
  ]
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="termT">
      <title id="termT">A terminal window. The command shop items --category-id electronics has been typed at the prompt, and a small table of items with their stock is printed underneath. The Pikku chameleon peeks over the top edge of the window.</title>
      <ellipse className="wash" cx="240" cy="210" rx="215" ry="150" />
      <path className="ink ink-fill" d="M40 96 L438 90 L442 330 L44 336 Z" />
      <path className="ink" d="M41 128 C 160 125, 300 127, 439 122" />
      <circle className="ink ink-thin" cx="64" cy="111" r="6" />
      <circle className="ink ink-thin" cx="86" cy="110" r="6" />
      <circle className="ink ink-thin" cx="108" cy="110" r="6" />
      <text className="mono" x="62" y="164" style={{ fontSize: 15 }}>
        <tspan className="tm-prompt">$</tspan> shop items --category-id electronics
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
      <Pk x={330} y={6} width={100} height={100} color="var(--color-clay)" />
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
            tagline="Type a word, run a function."
            art={<TerminalArt />}
            note="your functions, as a command-line program"
          >
            <Link to="/docs/wiring/cli" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Give listItems a word, and the terminal can call it."
            lede="The shop wires a program called shop, and listItems answers its items command. What you type is split into a command and flags, the flags become the one input listItems declares, and whatever it returns is printed."
            note="the function never reads argv"
          >
            <Flow title="One command from typing to printing" stages={FLOW} />
            <div className="cl-where" role="group" aria-label="Where the function runs">
              <div className="cl-where-box">
                <h3 className="display">On your machine</h3>
                <p>The local CLI builds your services and runs the function in the same process, then exits. For admin scripts and dev tools.</p>
                <p className="cl-where-path"><span>parse</span><span>run</span><span>print</span></p>
              </div>
              <p className="note cl-where-or" aria-hidden="true">or</p>
              <div className="cl-where-box">
                <h3 className="display">On your server</h3>
                <p>The remote CLI parses and prints on your machine, and sends the command to a running server over a WebSocket channel.</p>
                <p className="cl-where-path"><span>parse</span><span className="is-far">run, on the server</span><span>print</span></p>
              </div>
            </div>
          </HowItWorks>
          <ScrollStory
            id="what-it-does"
            title="Here is that command, from typing to the exit code."
            lede="A local run, in the order Pikku handles it. The remote CLI does the same, except the function runs on the server."
            note="scroll, and follow the command"
            items={STORY}
          />
          <ScrollStory
            id="properties"
            alt
            variant="list"
            title="A program and a function are enough. There is more you can say."
            lede="On the program, on each command, on each option, and on where it runs."
            note="flags come from the input schema"
            items={PROPERTIES}
          />
          <section className="sh-band" aria-labelledby="h-limits">
            <div className="sh-wrap">
              <Limits id="h-limits" level="h2" items={LIMITS} />
            </div>
          </section>
          <Close title="You can call it from a terminal. Next, from your own code.">
            <Link to="/wires/rpc" className="btn-ink">Next: RPC</Link>
            <Link to="/docs/wiring/cli" className="btn-line">The CLI in the docs</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

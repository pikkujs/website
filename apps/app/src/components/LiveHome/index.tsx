import React, { useState } from 'react'
import Link from '@/components/site/Link'
import { Pk } from '@pikku/theme-brand'
import { FanScene } from './FanScene'
import { LayersScene } from './LayersScene'
import { TypesScene } from './TypesScene'
import { DeployScene } from './DeployScene'
import './live-home.css'

/* The sections of the live homepage, restored. Each is wrapped in .lh, which scopes their styles away from the
   .sh kit the rest of the page uses. */

function CopyCmd({ cmd, prompt, copy }: { cmd: string; prompt?: boolean; copy?: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className="cmd"
      style={prompt ? { whiteSpace: 'normal', textAlign: 'left', alignItems: 'flex-start' } : undefined}
      aria-label={`Copy ${cmd}`}
      onClick={() => {
        try {
          void navigator.clipboard.writeText(copy ?? cmd)
        } catch {
          /* clipboard unavailable: the command is still on screen */
        }
        setDone(true)
        setTimeout(() => setDone(false), 1600)
      }}
    >
      {!prompt && <span aria-hidden="true">$</span>}
      {cmd}
      <span className="hand text-xl text-claydeep" style={{ minWidth: '3.2rem' }}>
        {done ? 'copied!' : 'copy'}
      </span>
    </button>
  )
}

function HeroInner() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 md:pt-16 pb-12 md:pb-20 grid md:grid-cols-[1.05fr_1fr] gap-8 md:gap-6 items-center">
      <div>
        <p className="hand text-2xl text-clay -rotate-2 mb-3">hello, I'm Pikku. Let's build something.</p>
        <h1 className="display text-[2.6rem] leading-[1.02] sm:text-6xl md:text-[4.3rem] font-semibold">
          Write it once. <span className="scribble">Ship every app.</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-soft max-w-xl leading-relaxed">
          Pikku is an open-source TypeScript framework. Write your functions once and ship them as a
          web, mobile, desktop, CLI and MCP app, on the database, auth, queue and AI you choose.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <CopyCmd cmd="npx pikku dev" />
          <Link to="/getting-started" className="btn-ink">
            Get started
          </Link>
          <Link to="/docs" className="btn-line">
            Read the docs
          </Link>
        </div>
        <p className="hand text-2xl mt-7 text-claydeep">or hand it to your AI coding agent</p>
        <div className="mt-2 max-w-xl">
          <CopyCmd
            prompt
            cmd="Use https://pikku.dev/prompt.md to …"
            copy="Use https://pikku.dev/prompt.md to "
          />
        </div>
        <p className="mt-5 text-sm text-soft">
          Open source. It runs on your own machine, and what you build is yours to keep.
        </p>
      </div>
      <figure className="relative m-0">
        <FanScene />
        <figcaption className="hand text-xl text-soft mt-2 text-center">
          same function, new colours for every job
        </figcaption>
      </figure>
    </section>
  )
}


const LAYERS: { title: string; body: string }[] = [
  {
    title: 'Apps',
    body: 'A web app, the same web app wrapped for iOS and Android with Tauri, a desktop app with the backend bundled in, a CLI and an MCP server. They all call the same functions.',
  },
  {
    title: 'One function, every way in',
    body: 'HTTP, WebSockets, queues, cron, triggers, MCP, agents and the CLI all reach the same function, and workflows run it in steps. Auth, permissions, validation and middleware go with it onto every one, so you write them once.',
  },
  {
    title: 'Whatever is underneath',
    body: 'The database, queue, scheduler, email, secrets and AI are interfaces. Swap one for another, or leave the default. Your functions never notice.',
  },
]

function LayersInner() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24">
      <div className="max-w-2xl">
        <p className="hand text-2xl text-clay">three layers</p>
        <h2 className="display text-4xl md:text-5xl font-semibold leading-tight mt-1">
          Apps on top. Backend underneath. Pikku in the middle.
        </h2>
        <p className="mt-4 text-lg text-soft leading-relaxed">
          None of them know about each other, only about your functions. So either side can change without rewriting the other, and the whole thing is ordinary
          TypeScript you can open, read and change.
        </p>
      </div>
      <div className="mt-10 md:mt-14">
        <LayersScene />
      </div>
      <ol className="mt-10 grid gap-8 md:grid-cols-3 list-none p-0">
        {LAYERS.map((l, i) => (
          <li key={l.title}>
            <p className="hand text-2xl text-clay">{i + 1}</p>
            <h3 className="display text-2xl font-semibold">{l.title}</h3>
            <p className="mt-2 text-soft leading-relaxed">{l.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}


function FrameworkInner() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-20 md:pb-32">
      <div className="grid md:grid-cols-2 gap-16 md:gap-16">
        <div>
          <h3 className="display text-3xl md:text-4xl font-semibold leading-tight">
            Types stitched from server to screen.
          </h3>
          <p className="mt-4 text-soft text-lg leading-relaxed">
            The types generated from your database and your functions flow all the way through the
            generated client to the interface, so a mismatch is caught before it ships.
          </p>
          <div className="mt-10"><TypesScene /></div>
        </div>
        <div>
          <h3 className="display text-3xl md:text-4xl font-semibold leading-tight">
            Carry it anywhere.
          </h3>
          <p className="mt-4 text-soft text-lg leading-relaxed">
            The same app runs serverless, on Cloudflare, or on a plain server you rent. Start on
            your laptop, choose a home later, and move house without a rewrite.
          </p>
          <div className="mt-10"><DeployScene /></div>
        </div>
      </div>
    </section>
  )
}


const ADDON_KINDS: { name: string; hint: string; why: string; wash: string; ink: string }[] = [
  {
    name: 'Inside your app',
    hint: 'you trust it',
    why: 'A connector running in your own process, installed like any other package.',
    wash: '#d7e3c8',
    ink: '#55703c',
  },
  {
    name: 'From an OpenAPI doc',
    hint: 'all you have is a spec',
    why: 'Point Pikku at any OpenAPI doc and plug the whole API in as typed functions.',
    wash: '#c9dbe2',
    ink: '#3d6373',
  },
  {
    name: 'In its own container',
    hint: "it's yours, but you're not so sure",
    why: 'A remote addon you run in a Docker image, so it stays sandboxed from your app.',
    wash: '#efd9a9',
    ink: '#b97d12',
  },
  {
    name: 'Run by someone else',
    hint: 'not your problem to host',
    why: 'A remote Pikku process someone else runs entirely. You just call it.',
    wash: '#ddd0ea',
    ink: '#6b4e8a',
  },
]

function AddonsInner() {
  return (
    <section className="bg-paper2/70 border-y-2 border-dashed border-ink/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="hand text-2xl text-clay">everything you didn't build</p>
          <h2 className="display text-4xl md:text-5xl font-semibold leading-tight mt-1">
            Trust an addon as far as you want.
          </h2>
          <p className="mt-4 text-lg text-soft leading-relaxed">
            Addons reach the rest of the world, from payments to mail. There are 2,500+ ready to
            call: over 200 hand-built, plus every OpenAPI service we could find. Where one runs is
            up to you, and you call it the same typed way wherever it is.
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 list-none p-0">
          {ADDON_KINDS.map((a) => (
            <li key={a.name} className="tech" style={{ ['--wash' as string]: a.wash }}>
              <Pk className="w-14 h-14" style={{ color: a.ink }} />
              <h3 className="display text-xl font-semibold mt-3">{a.name}</h3>
              <p className="hand text-xl mt-1 text-soft">{a.hint}</p>
              <p className="mt-1 text-soft leading-relaxed">{a.why}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 torn px-6 py-8 md:px-12 md:py-10 grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-center">
          <Pk className="w-20 h-20 md:w-24 md:h-24 text-moss" />
          <div>
            <p className="hand text-2xl text-clay">works on your own code too</p>
            <h3 className="display text-2xl md:text-3xl font-semibold leading-tight mt-1">
              Need real guardrails? Make it an addon.
            </h3>
            <p className="mt-2 text-soft text-lg leading-relaxed max-w-2xl">
              An addon is a self-contained piece of functionality, so you can split your own app
              along lines that hold. Tree-shaking already gets you microservices from one codebase. Addons
              give those pieces clearer boundaries.
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/addons" className="btn-line">
            Browse the addons
          </Link>
          <Link to="/docs/addon" className="btn-line">
            Read the addon docs
          </Link>
        </div>
      </div>
    </section>
  )
}


const wrap = (Inner: React.FC) => function Wrapped() { return <div className="lh"><Inner /></div> }
export const LiveHero = wrap(HeroInner)
export const LiveLayers = wrap(LayersInner)
export const LiveFramework = wrap(FrameworkInner)
export const LiveAddons = wrap(AddonsInner)

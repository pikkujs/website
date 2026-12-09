import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { Timeline } from '@/components/Story/Timeline'
import { COMMAND_GROUPS, SETTING_GROUPS, STORY } from './database-page/content'
import { DatabaseFigure } from './database-page/Figure'
import './database-page/database.css'

/** The table as written on a card, feeding a drum; the email row is tagged as personal. */
function DrumArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="dbT">
      <title id="dbT">A card listing the columns of a restockAlert table, with the email row tagged pii, and an arrow from the card into a database drum with a strip of SQL under it.</title>
      <ellipse className="wash" cx="246" cy="206" rx="214" ry="150" />
      {/* the declaration card */}
      <g transform="rotate(-4 124 176)">
        <path className="ink ink-fill" d="M32 64 L214 60 L218 296 L36 300 Z" />
        <text className="hand" x="52" y="98">restockAlert</text>
        <path className="ink ink-thin" d="M50 112 L200 109" />
        <text className="mono" x="52" y="142">itemId</text>
        <path className="db-mark" d="M46 162 L204 159 L205 187 L47 190 Z" />
        <text className="mono" x="52" y="180">email</text>
        <text className="mono db-tag" x="164" y="179">pii</text>
        <text className="mono" x="52" y="218">quantity</text>
        <text className="mono" x="52" y="256">status</text>
        <path className="ink ink-thin" d="M50 276 L150 274" />
      </g>
      {/* into the drum */}
      <path className="ink ink-clay" d="M226 150 C 252 118, 278 118, 300 134 M286 136 L302 136 L296 120" />
      {/* the drum */}
      <path className="ink ink-fill" d="M290 152 L292 296 C 300 336, 440 336, 448 292 L448 148" />
      <ellipse className="ink ink-fill" cx="369" cy="150" rx="79" ry="26" />
      <path className="ink ink-thin" d="M290 200 C 306 228, 434 226, 448 196 M291 248 C 307 276, 434 274, 448 244" />
      {/* the SQL slip */}
      <g transform="rotate(3 268 352)">
        <path className="ink ink-fill" d="M150 332 L388 330 L390 372 L152 374 Z" />
        <text className="mono" x="269" y="357" textAnchor="middle">create table …</text>
      </g>
    </svg>
  )
}

export default function DatabasePage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Database"
            tagline="Declare your tables once. Pikku writes the SQL, types your queries and keeps track of which columns are personal."
            art={<DrumArt />}
            note="the SQL is yours to read"
          >
            <Link to="/core/built-in-services" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>

          <HowItWorks
            title="One declaration, then everything is generated from it."
            lede="You describe a table in db/tables.ts. One command writes the migration, the next applies it and writes the TypeScript types, so your queries and your inputs follow the database."
          >
            <DatabaseFigure />
          </HowItWorks>

          <Timeline
            id="what-it-does"
            title="Here is the shop’s restock list, from a declaration to a row."
            lede="A shopper finds the decaf sold out and leaves an email. This is the table that holds it, and every step it takes."
            note="follow it down"
            items={STORY}
          />

          <Timeline
            id="commands"
            alt
            grouped
            title="Every pikku db command."
            lede="Eight commands under pikku db, with the flags that change what they do. The shop keeps each as a package script."
            note="all run from your project"
            items={COMMAND_GROUPS}
          />

          <Timeline
            id="settings"
            grouped
            title="What a table can say, and where it can live."
            lede="Everything db/tables.ts accepts: the shape of each column, how private it is, and the database underneath."
            note="plain data, no functions"
            items={SETTING_GROUPS}
          />

          <Close mascot={false} title="Your queries know the tables, and your build knows which columns are personal.">
            <Link to="/core/secrets" className="btn-line">Secrets and variables</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

import React from 'react'
import Link from '@/components/site/Link'
import Layout from '@/components/site/Layout'
import { Close, Hero } from '@/components/Story/Hero'
import { HowItWorks } from '@/components/Story/Figure'
import { Timeline } from '@/components/Story/Timeline'
import { GoodToKnow } from '@/components/Story/GoodToKnow'
import { CodeFlipProvider } from '@/components/Story/ScrollStory'
import { GOTCHAS, SETTING_GROUPS, STORY } from './translations-page/content'
import { TranslationsFigure } from './translations-page/Figure'

/** Two buttons, one English and one German, tied by thread to the one key slip they share. */
function KeyArt() {
  return (
    <svg className="sh-art" viewBox="0 0 480 400" role="img" aria-labelledby="trT">
      <title id="trT">A slip labelled catalogue__add in the middle, tied by thread to two buttons: Add to basket on the left and In den Warenkorb on the right. Below, a crossed-out button with Add to basket typed straight in.</title>
      <ellipse className="wash" cx="240" cy="196" rx="222" ry="150" />
      {/* the key */}
      <g transform="rotate(-3 240 92)">
        <path className="ink ink-fill" d="M140 66 L340 62 L342 118 L142 122 Z" />
        <text className="mono" x="241" y="98" textAnchor="middle">catalogue__add</text>
      </g>
      {/* threads */}
      <path className="ink ink-clay" d="M180 122 C 170 150, 140 170, 128 196 M300 120 C 312 150, 340 170, 352 196" />
      {/* the two buttons */}
      <g transform="rotate(-4 128 222)">
        <path className="ink ink-fill" d="M40 198 L214 194 L216 248 L42 252 Z" />
        <text className="hand" x="128" y="230" textAnchor="middle">Add to basket</text>
      </g>
      <g transform="rotate(4 352 222)">
        <path className="ink ink-fill" d="M258 198 L448 194 L450 248 L260 252 Z" />
        <text className="hand" x="354" y="230" textAnchor="middle">In den Warenkorb</text>
      </g>
      <text className="mono" x="128" y="276" textAnchor="middle" style={{ fontSize: 13 }}>en</text>
      <text className="mono" x="354" y="276" textAnchor="middle" style={{ fontSize: 13 }}>de</text>
      {/* the one typed straight in */}
      <path className="ink ink-fill ink-dash" d="M150 308 L330 304 L332 350 L152 354 Z" />
      <text className="mono" x="241" y="334" textAnchor="middle" style={{ fontSize: 14 }}>"Add to basket"</text>
      <path className="ink ink-clay" d="M146 300 L336 358 M336 300 L146 358" />
      <text className="hand" x="240" y="388" textAnchor="middle">does not compile</text>
    </svg>
  )
}

export default function TranslationsPage() {
  return (
    <Layout>
      <CodeFlipProvider>
        <div className="sh">
          <Hero
            title="Translations"
            tagline="Every word a person reads is a message with a key. Text typed straight into the interface does not compile, and the CLI keeps every language complete."
            art={<KeyArt />}
            note="one key, every language"
          >
            <Link to="/docs/frontend/i18n" className="btn-ink">Read the docs</Link>
            <a href="#how-it-works" className="btn-line">How it works</a>
          </Hero>
          <HowItWorks
            title="Follow one button from English into German."
            lede="The words live in a catalogue, the component asks for them by key, and a second language is a second file the CLI writes and checks."
          >
            <TranslationsFigure />
          </HowItWorks>
          <Timeline
            id="what-it-does"
            title="“Add to basket”, in a German shop."
            lede="The shop’s catalogue button, from its English message to a German one that is checked before it ships."
            note="follow catalogue__add"
            items={STORY}
          />
          <Timeline
            id="settings"
            alt
            grouped
            title="The commands, the helpers and the files."
            lede="Everything under pikku i18n, what the code uses, and where the languages are listed."
            note="run from the project root"
            items={SETTING_GROUPS}
          />
          <GoodToKnow items={GOTCHAS} />
          <Close mascot={false} title="Write the words once, and let the build say which language is unfinished.">
            <Link to="/clients/apps" className="btn-line">Build the app</Link>
          </Close>
        </div>
      </CodeFlipProvider>
    </Layout>
  )
}

import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Bubble, MiniClock, Sheet, Tick } from '@/components/Story/props'

/* One answer from the shop assistant, followed from the reply to its two grades. The quoted price is the thread. */

const TITLE = 'The shop assistant answers that the blue mug is £12. After the answer is sent, the run goes on a queue. pricesComeFromTools, plain code, sees that getItem was called and scores it 1. answersTheShopper, a judge model, reads the question and the answer and scores how well it was answered. The grades are saved with the run, and a test can grade a run the same way.'

export function ScorersFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Bubble tone="rose" mark={{ y: 112, text: '£12', width: 60 }} lines={[{ y: 76, text: 'the blue mug is', kind: 'body' }, { y: 148, text: 'getItem was called', kind: 'small' }]} />, title: 'The assistant answers', lines: ['and the shopper', 'has it already'] },
        { art: <Sheet tone="moss" lines={[{ y: 62, text: 'pricesComeFromTools', kind: 'small' }, { y: 120, text: 'score: 1', kind: 'label' }, { y: 160, text: 'quoted a price,', kind: 'body' }, { y: 184, text: 'looked it up', kind: 'body' }]} />, title: 'Code checks it', lines: ['on half the runs'], via: 'queued' },
        { art: <Sheet tone="slate" lines={[{ y: 62, text: 'answersTheShopper', kind: 'small' }, { y: 120, text: 'score: 0.9', kind: 'label' }, { y: 160, text: 'answered what', kind: 'body' }, { y: 184, text: 'was asked', kind: 'body' }]} />, title: 'A model judges it', lines: ['on one run in ten'], via: 'and' },
      ]}
      fork={{
        note: 'the grades',
        items: [
          { art: <MiniClock />, label: 'saved', text: 'with the live run' },
          { art: <Tick />, label: 'or in a test', text: 'which can fail on it' },
        ],
      }}
    />
  )
}

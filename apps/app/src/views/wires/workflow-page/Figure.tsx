import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Again, Cabinet, Hold, Sheet, Slips, Tick, Window, Press } from '@/components/Story/props'

/* One checkout of basket b_1, step by step, with what each step is written down as. */

const TITLE = 'A shopper checks out basket b_1. checkoutWorkflow runs its steps one after another: validate the basket, create the order, charge the card, finalize. Each result is written to the workflow store. If the process dies, the run replays and the finished steps hand back their stored results, so the card is not charged twice.'

export function WorkflowFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Window tone="slate" lines={[{ y: 88, text: 'Your basket', kind: 'label' }]} mark={{ y: 118, text: 'basket b_1', width: 110 }}><Press label="Pay" /></Window>, title: 'Checkout', lines: ['starts the run and gets', 'a run id back'] },
        { art: <Slips tone="moss" rows={[{ label: 'Validate basket' }, { label: 'Create order' }, { label: 'Process payment', marked: true }, { label: 'Finalize' }]} />, title: 'The steps', lines: ['each one is one of your', 'functions'], via: 'starts' },
        { art: <Cabinet tone="ochre" lines={[{ y: 64, text: 'run store', kind: 'label' }, { y: 96, text: '✓ Validate basket', kind: 'small' }, { y: 120, text: '✓ Create order', kind: 'small' }, { y: 150, text: '… payment', kind: 'small' }]} />, title: 'Written down', lines: ['every result, under', 'the step’s name'], via: 'records' },
      ]}
      fork={{
        note: 'and if',
        items: [
          { art: <Again />, label: 'It crashes', text: 'done steps stay' },
          { art: <Hold />, label: 'It must wait', text: 'sleep or approval' },
          { art: <Tick />, label: 'It finishes', text: 'the order is paid' },
        ],
      }}
    />
  )
}

import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Cabinet, Envelope, MiniMail, MiniQueue, Sheet } from '@/components/Story/props'

/* One mug running low: the warehouse notices, the trigger fires by name, onLowStock reacts. */

const TITLE = 'The warehouse reports item i_7 down to three. A trigger source that is listening, or a signed webhook, fires the trigger named low-stock with that event. onLowStock runs with the item and its stock as its input.'

export function TriggerFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Cabinet tone="ochre" lines={[{ y: 62, text: 'warehouse', kind: 'label' }, { y: 94, text: 'blue mug' }, { y: 150, text: '3 left', kind: 'note' }]} mark={{ y: 124, text: 'item i_7', width: 96 }} />, title: 'Something happens', lines: ['outside your app, when', 'nobody is calling it'] },
        { art: <Envelope tone="rose" lines={[{ y: 158, text: 'name', kind: 'small' }]} mark={{ y: 184, text: 'low-stock', width: 112 }} />, title: 'The trigger', lines: ['a source fires it by', 'this name'], via: 'fires' },
        { art: <Sheet tone="moss" mark={{ y: 66, text: 'onLowStock', width: 112 }} lines={[{ y: 112, text: "itemId: 'i_7'" }, { y: 138, text: 'stock: 3' }, { y: 186, text: 'validated like any', kind: 'body' }, { y: 208, text: 'other input', kind: 'body' }]} />, title: 'Your function', lines: ['the event is its input'], via: 'runs' },
      ]}
      fork={{
        note: 'two ways in',
        items: [
          { art: <MiniMail />, label: 'A source', text: 'stays subscribed' },
          { art: <MiniQueue />, label: 'A webhook', text: 'checked, queued' },
        ],
      }}
      aside="your function can’t tell"
    />
  )
}

import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Bubble, Hold, Sheet, Slips, Tick } from '@/components/Story/props'

/* One shopper asking the shop assistant for a USB hub. */

const TITLE = 'A signed-in shopper asks the shop assistant for a USB hub under £50. The assistant is a model with the shop’s own functions as tools, and it picks listItems. listItems runs under the shopper’s session. The model reads the result and answers, and the thread is saved. A call that needs approval would wait for a person instead.'

export function AgentFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Bubble tone="slate" lines={[{ y: 92, text: '“a USB hub', kind: 'note' }, { y: 122, text: 'under £50?”', kind: 'note' }, { y: 156, text: 'POST /agents/shop', kind: 'small' }]} />, title: 'A message', lines: ['from a signed-in', 'shopper'] },
        { art: <Slips tone="ochre" rows={[{ label: 'listCategories' }, { label: 'listItems', marked: true }, { label: 'getItem' }, { label: 'addToBasket' }]} />, title: 'The assistant', lines: ['a model, a goal and', 'your functions as tools'], via: 'asks' },
        { art: <Sheet tone="moss" mark={{ y: 66, text: 'listItems', width: 100 }} lines={[{ y: 112, text: "search: 'usb'" }, { y: 162, text: 'runs as the shopper,', kind: 'body' }, { y: 184, text: 'with every check', kind: 'body' }]} />, title: 'Your function', lines: ['the one the web app', 'calls too'], via: 'tool call' },
      ]}
      fork={{
        note: 'then',
        items: [
          { art: <Tick />, label: 'Answers', text: 'saves the thread' },
          { art: <Hold />, label: 'Or pauses', text: 'to ask a person' },
        ],
      }}
      aside="up to maxSteps turns"
    />
  )
}

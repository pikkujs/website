import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Cross, Envelope, Press, Sheet, Tick, Window } from '@/components/Story/props'

/* One shopper cancelling order o_1: the button, the request, the function, and what goes back. */

const TITLE = 'A shopper presses Cancel on order o_1. The browser sends POST /orders/o_1/cancel. The route takes o_1 out of the path and hands cancelOrder one input, { orderId: "o_1" }. The answer is a 200 with JSON, or a 401 without a session, or a 403 if the order is somebody else’s.'

export function HttpFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Window tone="slate" lines={[{ y: 88, text: 'Your order', kind: 'label' }]} mark={{ y: 118, text: 'order o_1', width: 100 }}><Press label="Cancel" /></Window>, title: 'A shopper', lines: ['presses Cancel on the', 'order page'] },
        { art: <Envelope tone="ochre" lines={[{ y: 156, text: 'POST', kind: 'label' }]} mark={{ y: 184, text: '/orders/o_1/cancel', width: 190 }} />, title: 'The request', lines: ['an address with the order', 'id inside it'], via: 'sends' },
        { art: <Sheet tone="moss" mark={{ y: 62, text: 'cancelOrder' }} lines={[{ y: 108, text: 'input', kind: 'small' }, { y: 134, text: "{ orderId: 'o_1' }" }, { y: 178, text: 'path, query and body,', kind: 'body' }, { y: 199, text: 'folded into one', kind: 'body' }]} />, title: 'Your function', lines: ['reads orderId, never', 'the request'], via: 'route' },
      ]}
      fork={{
        note: 'then',
        items: [
          { art: <Tick />, label: '200', text: 'cancelled, as JSON' },
          { art: <Cross />, label: '401', text: 'no session' },
          { art: <Cross tone="rose" />, label: '403', text: 'not their order' },
        ],
      }}
      aside="on Node, Bun or the cloud"
    />
  )
}

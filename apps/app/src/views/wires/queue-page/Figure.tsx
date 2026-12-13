import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Again, Cabinet, Cross, Envelope, Sheet, Tick } from '@/components/Story/props'

/* One confirmation email for one paid order, from the function that asks for it to how the job ends. */

const TITLE = 'Order o_1 is paid. finalizeOrder adds a job to the send-order-confirmation queue and carries on. The job waits in your backend until a worker takes it and runs sendOrderConfirmation. The job ends completed, tried again, or discarded.'

export function QueueFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" lines={[{ y: 62, text: 'finalizeOrder' }, { y: 108, text: 'order o_1 is paid', kind: 'body' }, { y: 148, text: 'queueService.add' }, { y: 196, text: 'and it carries on', kind: 'note' }]} />, title: 'A function', lines: ['hands off the slow part'] },
        { art: <Cabinet tone="ochre" lines={[{ y: 62, text: 'send-order-', kind: 'mono' }, { y: 82, text: 'confirmation' }, { y: 150, text: 'waiting', kind: 'note' }]} mark={{ y: 118, text: '{ orderId }', width: 130 }} />, title: 'The queue', lines: ['Redis, Postgres, NATS', 'or your cloud’s own'], via: 'adds' },
        { art: <Envelope tone="slate" lines={[{ y: 158, text: 'your order is in', kind: 'body' }, { y: 184, text: 'sendOrderConfirmation', kind: 'small' }]} />, title: 'A worker', lines: ['picks it up and runs', 'your function'], via: 'delivers' },
      ]}
      fork={{
        note: 'ends',
        items: [
          { art: <Tick />, label: 'Returns', text: 'completed' },
          { art: <Again />, label: 'Throws', text: 'tried again' },
          { art: <Cross />, label: 'discard()', text: 'no more attempts' },
        ],
      }}
    />
  )
}

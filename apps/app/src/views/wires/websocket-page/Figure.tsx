import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Cabinet, MiniPhone, MiniServer, MiniWindow, Sheet } from '@/components/Story/props'

/* Order o_1 ships: one function publishes to its topic, and everyone following it hears. */

const TITLE = 'Order o_1 ships. notifyOrderShipped publishes { status: "shipped" } to the topic order:o_1. The event hub passes it to everyone a subscribe function let follow that topic: the order page over a stream, the phone app over a WebSocket, and, through a relay, the listeners on another server.'

export function RealtimeFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" lines={[{ y: 64, text: 'notifyOrderShipped' }, { y: 112, text: 'order o_1 has left', kind: 'body' }, { y: 134, text: 'the warehouse', kind: 'body' }, { y: 200, text: 'eventHub.publish' }]} />, title: 'Something changes', lines: ['any function can say so:', 'a route, a job, a step'] },
        { art: <Cabinet tone="ochre" lines={[{ y: 66, text: 'topic', kind: 'label' }, { y: 140, text: "status: 'shipped'", kind: 'small' }]} mark={{ y: 108, text: 'order:o_1', width: 110 }} />, title: 'The event hub', lines: ['knows who a subscribe', 'function let follow it'], via: 'publish' },
      ]}
      fork={{
        note: 'delivers',
        items: [
          { art: <MiniWindow />, label: 'Order page', text: 'an SSE stream' },
          { art: <MiniPhone />, label: 'Phone app', text: 'a WebSocket' },
          { art: <MiniServer />, label: 'Another server', text: 'through a relay' },
        ],
      }}
      aside="clients never see the topic"
    />
  )
}

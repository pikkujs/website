import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Again, MiniServer, MiniWindow, Press, Sheet, Window } from '@/components/Story/props'

/* One name, cancelOrder, followed from the button to the function that answers to it. */

const TITLE = 'The order page calls cancelOrder by name through the generated client. The client posts it to the one generated route, POST /rpc/cancelOrder, which only answers functions marked expose: true. cancelOrder then runs its own checks. Inside the app the same name works from rpc.invoke, and across deployments from rpc.mesh.'

export function RpcFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Window tone="slate" mark={{ y: 92, text: 'cancelOrder' }} lines={[{ y: 120, text: '({ orderId })', kind: 'small' }]}><Press label="Cancel" /></Window>, title: 'The web app', lines: ['calls it by name, typed', 'from the function'] },
        { art: <Sheet tone="ochre" lines={[{ y: 64, text: 'one route', kind: 'label' }, { y: 106, text: 'POST /rpc/' }, { y: 184, text: 'only expose: true', kind: 'small' }, { y: 204, text: 'gets through', kind: 'body' }]} mark={{ y: 136, text: 'cancelOrder' }} />, title: 'One endpoint', lines: ['generated for you,', 'no route per function'], via: 'client' },
        { art: <Sheet tone="moss" mark={{ y: 66, text: 'cancelOrder' }} lines={[{ y: 116, text: 'a session', kind: 'body' }, { y: 142, text: 'orders:cancel' }, { y: 170, text: 'isOrderOwner' }, { y: 206, text: 'its own checks', kind: 'note' }]} />, title: 'Your function', lines: ['checked the same way', 'whoever calls it'], via: 'by name' },
      ]}
      fork={{
        note: 'and from code',
        items: [
          { art: <Again />, label: 'rpc.invoke', text: 'in the same app' },
          { art: <MiniServer />, label: 'rpc.mesh', text: 'elsewhere' },
          { art: <MiniWindow />, label: 'rpc.exposed', text: 'exposed ones only' },
        ],
      }}
      aside="the name is the address"
    />
  )
}

import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { MiniClock, MiniQueue, MiniServer, Parcel, Sheet } from '@/components/Story/props'

/* The shop's cancelOrder, on its way to being part of a Worker. */

const TITLE = 'cancelOrder takes kysely and queueService. Pikku groups it with the other functions that take the same services, bundles that group on its own, and uploads it as one Worker, with a D1 database, queues and cron triggers bound to the Workers that need them.'

export function CloudflareFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" mark={{ y: 66, text: 'cancelOrder' }} lines={[{ y: 112, text: 'takes', kind: 'body' }, { y: 140, text: 'kysely' }, { y: 166, text: 'queueService' }, { y: 204, text: 'and nothing else', kind: 'body' }]} />, title: 'Your function', lines: ['its services are read', 'from its body'] },
        { art: <Parcel tone="ochre" rows={['cancelOrder', 'its neighbours', 'a database, a queue']} />, title: 'A unit', lines: ['functions that need the', 'same services'], via: 'grouped' },
        { art: <Parcel tone="clay" rows={['only that code', 'wrangler.toml', 'its bindings']} />, title: 'A Worker', lines: ['bundled, checked and', 'uploaded on its own'], via: 'apply' },
      ]}
      fork={{
        note: 'bound to',
        items: [
          { art: <MiniServer />, label: 'D1 and R2', text: 'data and files' },
          { art: <MiniQueue />, label: 'Queues', text: 'jobs in between' },
          { art: <MiniClock />, label: 'Cron triggers', text: 'your schedules' },
        ],
      }}
      aside="web app hosted elsewhere"
    />
  )
}

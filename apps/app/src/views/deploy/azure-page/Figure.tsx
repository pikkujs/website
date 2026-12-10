import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { MiniClock, MiniQueue, MiniWindow, Parcel, Sheet } from '@/components/Story/props'

/* The shop's morning report, on its way to an Azure timer trigger. */

const TITLE = 'The shop wires dailySalesReport to 0 6 * * *. Pikku generates the unit’s entry, which registers an Azure timer with the schedule 0 0 6 * * *, and writes host.json and local.settings.json. You publish the folder to your Function App with Azure’s tools. Routes become app.http and queue workers app.storageQueue.'

export function AzureFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" lines={[{ y: 66, text: 'wireScheduler', kind: 'label' }, { y: 146, text: 'dailySalesReport' }, { y: 196, text: 'in your code', kind: 'note' }]} mark={{ y: 108, text: '0 6 * * *' }} />, title: 'A wiring', lines: ['a schedule, as the shop', 'already has it'] },
        { art: <Sheet tone="ochre" lines={[{ y: 66, text: 'app.timer', kind: 'label' }, { y: 146, text: 'host.json' }, { y: 176, text: 'local.settings' }, { y: 198, text: '.json' }]} mark={{ y: 108, text: '0 0 6 * * *', width: 120 }} />, title: 'Generated code', lines: ['six fields, seconds', 'first'], via: 'writes' },
        { art: <Parcel tone="clay" rows={['your Function App', 'its settings', 'its storage']} />, title: 'Azure', lines: ['you create it and', 'publish to it'], via: 'you run' },
      ]}
      fork={{
        note: 'also',
        items: [
          { art: <MiniWindow />, label: 'app.http', text: 'your routes' },
          { art: <MiniQueue />, label: 'storageQueue', text: 'your workers' },
          { art: <MiniClock />, label: 'app.timer', text: 'your schedules' },
        ],
      }}
      aside="in beta"
    />
  )
}

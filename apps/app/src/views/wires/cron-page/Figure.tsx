import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Clock, Console, Sheet } from '@/components/Story/props'

/* The shop's morning sales report: the schedule, the tick, the function, the line in the log. */

const TITLE = 'The schedule 0 6 * * * is written on the shop’s dailySalesReport. At six, the scheduler runs the task by name. The function reads yesterday’s orders and writes a summary to the log. Nobody called it, so there is nobody to answer.'

export function CronFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" lines={[{ y: 66, text: 'wireScheduler', kind: 'label' }, { y: 148, text: 'dailySalesReport' }, { y: 196, text: 'every morning', kind: 'note' }]} mark={{ y: 110, text: '0 6 * * *' }} />, title: 'A schedule', lines: ['a name, five fields', 'and a function'] },
        { art: <Clock tone="ochre" mark={{ y: 226, text: '06:00', width: 76 }} />, title: 'A clock', lines: ['a scheduler service, or', 'your platform’s timer'], via: 'read by' },
        { art: <Sheet tone="slate" lines={[{ y: 62, text: 'dailySalesReport' }, { y: 112, text: 'reads yesterday’s', kind: 'body' }, { y: 134, text: 'orders', kind: 'body' }, { y: 188, text: 'no input, no caller', kind: 'body' }]} />, title: 'Your function', lines: ['runs with a new trace', 'and no session'], via: 'tick' },
        { art: <Console tone="rose" lines={[{ y: 108, text: 'daily sales' }, { y: 140, text: 'orders: 42', kind: 'small' }, { y: 166, text: 'total: £1,830', kind: 'small' }, { y: 198, text: 'next: tomorrow', kind: 'small' }]} />, title: 'The log', lines: ['the summary is the', 'only thing that comes out'], via: 'logs' },
      ]}
    />
  )
}

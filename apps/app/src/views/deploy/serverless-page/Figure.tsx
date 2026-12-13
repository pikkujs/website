import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { MiniClock, MiniQueue, MiniServer, Parcel, Sheet } from '@/components/Story/props'

/* The shop's order confirmation job, on its way to a Lambda fed by SQS. */

const TITLE = 'The send-order-confirmation worker is wired in the shop. Pikku bundles the unit that holds it and writes it into serverless.yml: a Lambda, and an SQS queue with a dead-letter queue that feeds it. You deploy the file with the Serverless Framework. Routes become HTTP API events and schedules become EventBridge rules.'

export function ServerlessFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" lines={[{ y: 66, text: 'wireQueueWorker', kind: 'label' }, { y: 106, text: 'send-order-' }, { y: 128, text: 'confirmation' }, { y: 188, text: 'in your code', kind: 'note' }]} />, title: 'A wiring', lines: ['a queue worker, as the', 'shop already has it'] },
        { art: <Sheet tone="ochre" mark={{ y: 62, text: 'serverless.yml', width: 150 }} lines={[{ y: 104, text: 'functions:' }, { y: 132, text: 'events: sqs', kind: 'small' }, { y: 160, text: 'resources:' }, { y: 188, text: 'queue + DLQ', kind: 'small' }]} />, title: 'The file', lines: ['written for you, one', 'bundle per Lambda'], via: 'writes' },
        { art: <Parcel tone="clay" rows={['a Lambda', 'an SQS queue', 'its dead letters']} />, title: 'AWS', lines: ['shipped by the', 'Serverless Framework'], via: 'you run' },
      ]}
      fork={{
        note: 'also',
        items: [
          { art: <MiniServer />, label: 'HTTP API', text: 'your routes' },
          { art: <MiniClock />, label: 'EventBridge', text: 'your schedules' },
          { art: <MiniQueue />, label: 'SSM', text: 'secrets, by name' },
        ],
      }}
      aside="in beta"
    />
  )
}

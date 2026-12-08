import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Bubble, Sheet } from '@/components/Story/props'

/* One shopper's question from a chat app: the message, the one shape, the handler, the reply. */

const TITLE = 'A shopper types "where is my mug?" in a chat app. The adapter turns the platform’s payload into one shape: senderId, text and the raw event. handleChatMessage runs on it, and what it returns is sent back to the same sender.'

export function GatewayFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Bubble tone="rose" lines={[{ y: 92, text: '“where is my', kind: 'note' }, { y: 122, text: 'mug?”', kind: 'note' }, { y: 156, text: 'from a chat app', kind: 'body' }]} />, title: 'A message', lines: ['in the platform’s own', 'format'] },
        { art: <Sheet tone="ochre" lines={[{ y: 66, text: 'one shape', kind: 'label' }, { y: 106, text: "senderId: 'u_8'" }, { y: 170, text: 'raw: { … }' }, { y: 206, text: 'the same for all', kind: 'body' }]} mark={{ y: 138, text: 'text', width: 70 }} />, title: 'The adapter', lines: ['parses it, or ignores', 'what is not a message'], via: 'parsed' },
        { art: <Sheet tone="moss" lines={[{ y: 68, text: 'handleChatMessage' }, { y: 118, text: 'reads text and', kind: 'body' }, { y: 140, text: 'senderId only', kind: 'body' }, { y: 190, text: 'then returns a reply', kind: 'body' }]} />, title: 'Your function', lines: ['checked like any other', 'call'], via: 'checked' },
        { art: <Bubble tone="slate" lines={[{ y: 92, text: '“it ships', kind: 'note' }, { y: 122, text: 'tomorrow”', kind: 'note' }, { y: 156, text: 'to the same sender', kind: 'body' }]} />, title: 'The reply', lines: ['goes back the way', 'it came'], via: 'sends' },
      ]}
      aside="webhook, socket or listener"
    />
  )
}

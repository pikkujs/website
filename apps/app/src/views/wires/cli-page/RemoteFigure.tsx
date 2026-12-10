import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Console, Sheet } from '@/components/Story/props'

/* A remote run: what stays on the laptop, what crosses the socket, what runs on the server, and what comes back. */

/** The socket between the two machines, with the credential riding on the opening. Plum: the connection itself. */
function Socket() {
  return (
    <g style={{ '--pig': 'var(--hue-plum)' } as React.CSSProperties}>
      <ellipse className="wash" cx="120" cy="124" rx="130" ry="112" />
      <path className="ink ink-fill" d="M18 92 L222 88 L224 156 L20 160 Z" />
      <path className="ink ink-thin" d="M40 112 C 90 108, 150 116, 200 110 M40 136 C 90 132, 150 140, 200 134" />
      <text className="sc-label" x="120" y="62" textAnchor="middle">WebSocket</text>
      <text className="sc-mono sc-small" x="120" y="194" textAnchor="middle">/cli/shop</text>
      <text className="sc-body" x="120" y="220" textAnchor="middle">token sent once, on open</text>
    </g>
  )
}

const TITLE = 'On your laptop you type shop items --category-slug electronics into the client program, which knows no commands and sends the words untouched over one WebSocket to /cli/shop, carrying your saved login or an API key when it opens. On the server the words are parsed, and listItems runs with your session, its scopes and permissions checked. Progress and the result come back over the socket and your renderer prints them on the laptop, with the exit code from the server.'

export function RemoteFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Console tone="slate" lines={[{ y: 104, x: 112, text: 'shop items' }, { y: 140, text: '--category-slug' }, { y: 188, text: 'knows no commands', kind: 'body' }]} />, title: 'Your laptop', lines: ['the client sends the', 'words as typed'] },
        { art: <Socket />, title: 'One connection', lines: ['signed in once,', 'as you'], via: 'connects' },
        { art: <Sheet tone="moss" mark={{ y: 70, text: 'listItems' }} lines={[{ y: 118, text: 'parsed here,', kind: 'body' }, { y: 142, text: 'run as your session,', kind: 'body' }, { y: 166, text: 'permissions checked', kind: 'body' }]} />, title: 'Your server', lines: ['the same function a', 'route or an agent calls'], via: 'argv' },
        { art: <Console tone="rose" lines={[{ y: 112, text: 'ID     NAME' }, { y: 142, text: 'item-7 USB hub', kind: 'small' }, { y: 166, text: 'item-9 Webcam', kind: 'small' }, { y: 200, text: 'exit 0', kind: 'small' }]} />, title: 'Back on your laptop', lines: ['your renderer prints', 'progress and the result'], via: 'streamed' },
      ]}
      aside="the server can ask the laptop for something only if the client offers it"
    />
  )
}

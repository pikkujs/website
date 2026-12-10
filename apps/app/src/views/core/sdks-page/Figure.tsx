import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'
import { MiniPhone, MiniServer, MiniWindow, Sheet } from '@/components/Story/props'

/* One order, followed from the function that reads it to a call the compiler checks. */

/** The generated map: one entry, written by pikku all. Indigo, the colour of the generated layer. */
function MapSheet() {
  return (
    <g style={{ '--pig': 'var(--hue-indigo)' } as React.CSSProperties}>
      <ellipse className="wash" cx="120" cy="124" rx="130" ry="112" />
      <path className="ink ink-fill" d="M22 16 L182 12 L218 46 L220 226 L24 230 Z" />
      <path className="ink ink-thin" d="M182 12 L184 45 L218 46" />
      <text className="sc-label" x="120" y="62" textAnchor="middle">the RPC map</text>
      <Name x={112} y={104} width={126}>'getOrder'</Name>
      <text className="sc-mono sc-small" x="50" y="140">input:</text>
      <text className="sc-mono sc-small" x="70" y="160">{'{ orderId }'}</text>
      <text className="sc-mono sc-small" x="50" y="186">output:</text>
      <text className="sc-mono sc-small" x="70" y="206">{'{ status, … }'}</text>
    </g>
  )
}

/** The call in an editor, with the misspelt one underlined. */
function Editor() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="120" cy="124" rx="130" ry="112" />
      <path className="ink ink-fill" d="M14 26 L226 22 L228 224 L16 228 Z" />
      <path className="ink" d="M14 54 L227 50 M30 40 L31 41 M44 40 L45 41 M58 39 L59 40" />
      <text className="sc-mono sc-small" x="32" y="88">invoke(</text>
      <Name x={130} y={116} width={118}>'getOrder'</Name>
      <text className="sc-mono sc-small" x="44" y="146">{'{ orderId }'}</text>
      <text className="sc-mono sc-small" x="32" y="188">invoke('getOrders'</text>
      <path className="ink ink-clay" d="M86 196 q 5 -6 10 0 t 10 0 t 10 0 t 10 0 t 10 0 t 10 0 t 10 0" />
      <text className="sc-note" x="152" y="218" textAnchor="middle">does not compile</text>
    </g>
  )
}

const TITLE = 'getOrder, an exposed function that takes an orderId and returns the order, goes through pikku all into a map of every exposed function with its input and output. A call to invoke("getOrder", { orderId }) is checked against that entry, and a call to getOrders is underlined: it does not compile. The same map types a React hook, a fetch to the route and a call from another service. Events and streamed payloads are not in it.'

export function SdkFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" mark={{ y: 74, text: 'getOrder' }} lines={[{ y: 122, text: 'expose: true' }, { y: 160, text: 'takes an orderId', kind: 'body' }, { y: 184, text: 'returns the order', kind: 'body' }]} />, title: 'Your function', lines: ['with a schema in', 'and a schema out'] },
        { art: <MapSheet />, title: 'The map', lines: ['every exposed function,', 'written for you'], via: 'pikku all' },
        { art: <Editor />, title: 'The call', lines: ['checked by name, input', 'and output'], via: 'import' },
      ]}
      fork={{
        note: 'the same map',
        items: [
          { art: <MiniPhone />, label: 'React', text: 'usePikkuQuery' },
          { art: <MiniWindow />, label: 'fetch', text: '/orders/:orderId' },
          { art: <MiniServer />, label: 'Another service', text: 'PikkuRPC in Node' },
        ],
      }}
      aside="pushed events and SSE payloads are not in it"
    />
  )
}

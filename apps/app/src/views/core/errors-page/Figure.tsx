import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Again, Cross, MiniWindow, Sheet, Slips, Window } from '@/components/Story/props'

/* Three cups asked for, two on the shelf: thrown, looked up, answered. */

const TITLE = 'addCupsToBasket is asked for three cups with two in stock, and throws NotEnoughStockError. Pikku looks the class up in the errors registered with addError: NotFoundError is 404, NotEnoughStockError 409, BadGatewayError 502. The HTTP caller gets status 409 with the message Only 2 left, the payload saying two are in stock, and an errorId. Over a WebSocket the socket is sent an error message and closed; over MCP an error without an mcpCode is -32603; in a queue or a workflow step the attempt fails and is tried again.'

export function ErrorsFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" mark={{ y: 72, text: 'addCupsToBasket', width: 170 }} lines={[{ y: 118, text: 'quantity: 3' }, { y: 142, text: 'stock: 2' }, { y: 196, text: 'throw', kind: 'note' }]} />, title: 'The function', lines: ['refuses, and says why', 'with a class'] },
        { art: <Slips tone="ochre" rows={[{ label: '404', hint: 'NotFoundError' }, { label: '409', hint: 'NotEnoughStockError', marked: true }, { label: '502', hint: 'BadGatewayError' }]} />, title: 'The register', lines: ['each class and its status,', 'from addError'], via: 'looked up' },
        { art: <Window tone="rose" lines={[{ y: 100, text: '409', kind: 'label' }, { y: 136, text: 'Only 2 left' }, { y: 164, text: 'inStock: 2' }, { y: 200, text: 'and an errorId', kind: 'note' }]} />, title: 'The caller', lines: ['the status, your message', 'and the payload'], via: 'HTTP' },
      ]}
      fork={{
        note: 'or instead',
        items: [
          { art: <Cross />, label: 'WebSocket', text: 'an error message, then closed' },
          { art: <MiniWindow />, label: 'MCP', text: '-32603 without an mcpCode' },
          { art: <Again />, label: 'Queue or workflow', text: 'the attempt is retried' },
        ],
      }}
      aside="nothing is written to the basket"
    />
  )
}

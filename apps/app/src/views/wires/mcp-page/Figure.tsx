import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Bubble, Sheet, Slips } from '@/components/Story/props'

/* A question about one item, asked in somebody's AI client, answered by the shop's own function. */

const TITLE = 'Someone asks their AI assistant about a mug in the shop. The client reads the menu at /mcp: the shop’s tools, with names, descriptions and input schemas. It calls getItemForAI with the item id. The function runs its checks and answers, and the result goes back as content the model can read.'

export function McpFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Bubble tone="slate" lines={[{ y: 92, text: '“is the blue', kind: 'note' }, { y: 122, text: 'mug in stock?”', kind: 'note' }, { y: 156, text: 'in an AI client', kind: 'body' }]} />, title: 'A question', lines: ['asked somewhere that', 'is not your app'] },
        { art: <Slips tone="ochre" rows={[{ label: 'getItemForAI', hint: 'tool', marked: true }, { label: 'update_stock', hint: 'tool' }, { label: 'shop://items/{…}', hint: 'resource' }]} />, title: 'The menu', lines: ['built from your code,', 'read from /mcp'], via: 'reads' },
        { art: <Sheet tone="moss" mark={{ y: 66, text: 'getItemForAI', width: 130 }} lines={[{ y: 112, text: "itemId: 'item-7'" }, { y: 158, text: 'session, scopes,', kind: 'body' }, { y: 180, text: 'validation and', kind: 'body' }, { y: 202, text: 'permissions', kind: 'body' }]} />, title: 'Your function', lines: ['checked like any', 'other call'], via: 'calls' },
        { art: <Bubble tone="slate" lines={[{ y: 92, text: '“yes, there', kind: 'note' }, { y: 122, text: 'are 3 left”', kind: 'note' }, { y: 156, text: 'from your data', kind: 'body' }]} />, title: 'The answer', lines: ['content the model', 'can read'], via: 'returns' },
      ]}
    />
  )
}

import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Console, Sheet } from '@/components/Story/props'

/* One command line: the words typed, the input they become, the function, the printout. */

const TITLE = 'Someone types shop items --category-slug electronics. The flag becomes { categorySlug: "electronics" }, checked against listItems’ schema. listItems runs, and the command’s renderer prints what it returns as a table.'

export function CliFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Console tone="slate" lines={[{ y: 90, x: 108, text: 'shop items' }, { y: 134, text: '--category-slug' }]} mark={{ y: 166, text: 'electronics' }} />, title: 'What you type', lines: ['a program, a command', 'and its flags'] },
        { art: <Sheet tone="ochre" lines={[{ y: 66, text: 'parsed', kind: 'label' }, { y: 110, text: 'categorySlug:' }, { y: 184, text: 'kebab-case becomes', kind: 'body' }, { y: 204, text: 'camelCase', kind: 'body' }]} mark={{ y: 140, text: 'electronics' }} />, title: 'One input', lines: ['only the keys the', 'function asks for'], via: 'parsed' },
        { art: <Sheet tone="moss" lines={[{ y: 70, text: 'listItems' }, { y: 124, text: 'validates,', kind: 'body' }, { y: 146, text: 'checks permissions,', kind: 'body' }, { y: 168, text: 'then runs', kind: 'body' }]} />, title: 'Your function', lines: ['the same one a route', 'or an agent calls'], via: 'checked' },
        { art: <Console tone="rose" lines={[{ y: 112, text: 'ID     NAME' }, { y: 142, text: 'item-7 USB hub', kind: 'small' }, { y: 166, text: 'item-9 Webcam', kind: 'small' }, { y: 196, text: 'or --json' }]} />, title: 'Printed', lines: ['by your renderer, or', 'as JSON'], via: 'returned' },
      ]}
    />
  )
}

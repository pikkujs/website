import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Cabinet, Cross, Sheet, Tick, Window } from '@/components/Story/props'

/* A photo of the cappuccino cups: a signed URL from a function, the bytes straight from the browser to the store. */

const TITLE = 'requestItemPhotoUpload, which only staff with catalogue:write may call, picks a key under items/itm_cup and returns a signed upload URL. The browser sends the photo straight to that URL, without the session, and it lands in the shop bucket. saveItemPhoto then puts the photo’s URL on the item. An upload without a valid signature is refused with 403, and one over the size limit with 413.'

export function FilesFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" mark={{ y: 72, text: 'getUploadURL', width: 150 }} lines={[{ y: 118, text: 'items/itm_cup/' }, { y: 142, text: '…-cups.jpg' }, { y: 196, text: 'signed, 15 minutes', kind: 'note' }]} />, title: 'A signed URL', lines: ['from a function', 'staff may call'] },
        { art: <Window tone="rose" lines={[{ y: 104, text: 'cups.jpg', kind: 'label' }, { y: 140, text: 'PUT', kind: 'mono' }, { y: 170, text: 'no session, just', kind: 'body' }, { y: 194, text: 'the signature', kind: 'body' }]} />, title: 'The browser', lines: ['sends the file', 'straight to storage'], via: 'the URL' },
        { art: <Cabinet tone="ochre" mark={{ y: 86, text: 'shop', width: 90 }} lines={[{ y: 120, text: 'items/itm_cup/' }, { y: 144, text: '…-cups.jpg' }]} />, title: 'The bucket', lines: ['the photo, public,', 'under its key'], via: 'PUT' },
      ]}
      fork={{
        note: 'then',
        items: [
          { art: <Tick />, label: 'saveItemPhoto', text: 'the URL goes on the item' },
          { art: <Cross />, label: 'No signature', text: 'refused with 403' },
          { art: <Cross tone="ochre" />, label: 'Over sizeLimit', text: 'refused with 413' },
        ],
      }}
      aside="the photo never passes through a function"
    />
  )
}

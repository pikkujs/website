import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Cross, Sheet, Tick, Window } from '@/components/Story/props'

/* "Add to basket": one key, the button that asks for it, and the German file the CLI adds. */

const TITLE = 'messages/en.json holds catalogue__add, “Add to basket”. The catalogue card’s button calls m.catalogue__add(). pikku i18n add de writes messages/de.json with every key marked missing, and pikku i18n key sets “In den Warenkorb”. A bare string in a button does not compile, i18n check --strict fails while anything is untranslated, and the product’s own name is marked as data with asI18n.'

export function TranslationsFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" mark={{ y: 82, text: 'catalogue__add', width: 160 }} lines={[{ y: 40, text: 'messages/en.json', kind: 'small', x: 104 }, { y: 128, text: '"Add to basket"' }, { y: 196, text: 'one key per phrase', kind: 'note' }]} />, title: 'The message', lines: ['written once,', 'with a key'] },
        { art: <Window tone="rose" lines={[{ y: 100, text: 'Cappuccino cups', kind: 'label' }, { y: 160, text: 'm.catalogue__add()' }, { y: 200, text: 'asks by name', kind: 'note' }]} />, title: 'The button', lines: ['a typed call,', 'not a string'], via: 'compiled' },
        { art: <Sheet tone="ochre" mark={{ y: 82, text: 'catalogue__add', width: 160 }} lines={[{ y: 40, text: 'messages/de.json', kind: 'small', x: 104 }, { y: 128, text: '"In den Warenkorb"' }, { y: 196, text: 'added by the CLI', kind: 'note' }]} />, title: 'In German', lines: ['the same key,', 'translated'], via: 'i18n add' },
      ]}
      fork={{
        note: 'and checked',
        items: [
          { art: <Cross />, label: '"Add to basket"', text: 'typed in: does not compile' },
          { art: <Cross tone="ochre" />, label: 'i18n check --strict', text: 'fails while untranslated' },
          { art: <Tick />, label: 'asI18n(item.name)', text: 'data, left as it is' },
        ],
      }}
      aside="the interface is translated, not the data"
    />
  )
}

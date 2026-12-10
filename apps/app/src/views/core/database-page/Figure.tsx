import React from 'react'
import { Scene, pig } from '@/components/Story/Scene'
import { Cross, Sheet, Tick } from '@/components/Story/props'

/* One table: restockAlert, declared, written as SQL, applied, and then known to the code. */

/** The database: a drum holding the new table beside the shop's others. */
function Drum() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="120" cy="124" rx="130" ry="112" />
      <path className="ink ink-fill" d="M42 48 L43 198 C 52 236, 188 236, 197 196 L198 46" />
      <ellipse className="ink ink-fill" cx="120" cy="47" rx="78" ry="24" />
      <path className="ink ink-thin" d="M42 94 C 56 118, 184 118, 198 92" />
      <text className="sc-mono sc-small" x="120" y="134" textAnchor="middle">item · order</text>
      <path className="sc-mark" d="M56 152 L186 150 L185 176 L57 178 Z" />
      <text className="sc-mono" x="121" y="170" textAnchor="middle">restock_alert</text>
      <text className="sc-note" x="120" y="204" textAnchor="middle">the new one</text>
    </g>
  )
}

const TITLE = 'The restockAlert table is declared in db/tables.ts, with its email marked as personal data. pikku db generate writes a SQL migration from it. pikku db migrate applies that to the database and writes the types. In your code the query is then typed, and logging the email is reported.'

export function DatabaseFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        {
          art: <Sheet tone="moss" mark={{ y: 70, text: 'restockAlert', width: 150 }} lines={[{ y: 40, text: 'db/tables.ts', kind: 'small' }, { y: 116, text: 'itemId' }, { y: 142, text: 'email · pii' }, { y: 168, text: 'status' }, { y: 206, text: 'you write this', kind: 'note' }]} />,
          title: 'You declare it',
          lines: ['the columns, and which', 'ones are personal'],
        },
        {
          art: <Sheet tone="slate" lines={[{ y: 40, text: 'app-tables.sql', kind: 'small' }, { y: 90, text: 'create table' }, { y: 114, text: '"restock_alert"' }, { y: 150, text: 'create index' }, { y: 204, text: 'yours to read', kind: 'note' }]} />,
          title: 'A migration',
          lines: ['SQL in a file you', 'review and commit'],
          via: 'generate',
        },
        { art: <Drum />, title: 'The database', lines: ['the table is created,', 'the types are written'], via: 'migrate' },
      ]}
      fork={{
        note: 'in code',
        items: [
          { art: <Tick />, label: 'A typed query', text: 'status is checked' },
          { art: <Cross />, label: 'Log the email', text: 'reported as PKU954' },
        ],
      }}
      aside="one file says it all"
    />
  )
}

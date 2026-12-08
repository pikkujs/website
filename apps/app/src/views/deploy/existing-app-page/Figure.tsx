import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'
import { Cross, Sheet, Tick } from '@/components/Story/props'

/* The cappuccino cups, asked for from an Express app that already had routes of its own. */

/** The existing server: its own route on top, Pikku in the slot underneath. */
function Server() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="120" cy="124" rx="130" ry="112" />
      <path className="ink ink-fill" d="M20 22 L218 18 L220 226 L22 230 Z" />
      <text className="sc-label" x="120" y="54" textAnchor="middle">express()</text>
      <path className="ink ink-thin" d="M38 70 L202 67" />
      <text className="sc-mono sc-small" x="120" y="100" textAnchor="middle">get('/health')</text>
      <path className="ink ink-clay" d="M40 124 L200 121 L201 206 L41 209 Z" />
      <Name x={120} y={158} width={150}>pikku</Name>
      <text className="sc-mono sc-small" x="120" y="190" textAnchor="middle">every wired route</text>
    </g>
  )
}

const TITLE = 'pikku all writes a bootstrap that registers every route. At startup the shop imports it and creates its services. The Express app keeps its own /health route and mounts Pikku last. GET /health is answered by Express, GET /items/itm_cup by the shop’s getItem, and a path nobody wired gets a 404 from Pikku.'

export function ExistingAppFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" lines={[{ y: 40, text: 'generated', kind: 'small' }, { y: 92, text: 'pikku-bootstrap' }, { y: 120, text: '.gen.ts' }, { y: 164, text: 'every route and', kind: 'body' }, { y: 188, text: 'function, registered', kind: 'body' }]} />, title: 'The bootstrap', lines: ['one import that', 'registers it all'] },
        { art: <Sheet tone="ochre" mark={{ y: 82, text: 'startShop', width: 130 }} lines={[{ y: 128, text: 'createSingleton' }, { y: 152, text: 'Services(config)' }, { y: 204, text: 'once, at startup', kind: 'note' }]} />, title: 'The services', lines: ['your factory, on', 'your database'], via: 'import' },
        { art: <Server />, title: 'Your server', lines: ['your routes first,', 'Pikku last'], via: 'app.use' },
      ]}
      fork={{
        note: 'one port',
        items: [
          { art: <Tick tone="slate" />, label: '/health', text: 'answered by Express' },
          { art: <Tick />, label: '/items/itm_cup', text: 'answered by getItem' },
          { art: <Cross />, label: '/nope', text: 'a 404 from Pikku' },
        ],
      }}
      aside="the same checks as pikku dev"
    />
  )
}

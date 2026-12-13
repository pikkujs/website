import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Cross, Hold, Sheet, Slips, Tick, Window } from '@/components/Story/props'

/* One price change: through the layers to updatePrice, and back out through them. */

const TITLE = 'A PATCH to /api/v1/items/itm_cup/price passes through the layers in order: global middleware, the HTTP middleware for every route, the HTTP middleware for /api/v1/*, the wiring’s rate limit, and the function’s own validate and audit middleware. Then updatePrice runs. On the way back each layer finishes what it started after next(), innermost first. A layer that throws stops the call with that error, and one that never calls next answers itself and the function does not run.'

export function MiddlewareFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Window tone="slate" lines={[{ y: 104, text: 'PATCH', kind: 'label' }, { y: 138, text: '/api/v1/items/' }, { y: 160, text: 'itm_cup/price' }, { y: 200, text: 'priceCents: 450', kind: 'small' }]} />, title: 'The request', lines: ['a price change', 'from the back office'] },
        { art: <Slips tone="ochre" rows={[{ label: 'global', hint: 'responseTime' }, { label: "'*'", hint: 'securityHeaders' }, { label: "'/api/v1/*'", hint: 'apiKeyValidation' }, { label: 'wiring', hint: 'rateLimit', marked: true }]} />, title: 'The layers', lines: ['outside in, then sorted', 'by priority'], via: 'in' },
        { art: <Sheet tone="moss" mark={{ y: 72, text: 'updatePrice', width: 130 }} lines={[{ y: 120, text: 'validatePriceChange', kind: 'small' }, { y: 144, text: 'auditPriceChange', kind: 'small' }, { y: 196, text: 'its own, innermost', kind: 'note' }]} />, title: 'The function', lines: ['with its own middleware', 'closest to it'], via: 'next()' },
      ]}
      fork={{
        note: 'then',
        items: [
          { art: <Tick />, label: 'Back out', text: 'each layer’s code after next()' },
          { art: <Cross />, label: 'A layer throws', text: 'the call stops with that error' },
          { art: <Hold />, label: 'No next()', text: 'the function never runs' },
        ],
      }}
      aside="a queue job or a cron run skips only the HTTP layers"
    />
  )
}

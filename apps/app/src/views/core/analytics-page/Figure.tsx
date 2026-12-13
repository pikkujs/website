import React from 'react'
import { Scene, pig } from '@/components/Story/Scene'
import { Hold, Sheet, Tick } from '@/components/Story/props'

/* One finished checkout: recorded by a function, stamped, and handed to whichever sinks asked for it. */

/** The record as it leaves the function, with what Pikku stamped on it. */
function Record() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="120" cy="124" rx="130" ry="112" />
      <path className="ink ink-fill" d="M26 18 L212 14 L216 228 L28 232 Z" />
      <text className="sc-mono sc-small" x="44" y="54">checkout_completed</text>
      <text className="sc-mono sc-small" x="44" y="80">amount: 24</text>
      <path className="ink ink-thin" d="M40 96 L200 93" />
      <text className="sc-note" x="196" y="122" textAnchor="end">stamped</text>
      <text className="sc-mono sc-small" x="44" y="148">userId</text>
      <text className="sc-mono sc-small" x="44" y="172">functionId</text>
      <text className="sc-mono sc-small" x="44" y="196">traceId</text>
      <text className="sc-mono sc-small" x="44" y="220">consent</text>
    </g>
  )
}

const TITLE = 'completeCheckout records checkout_completed with an amount. Pikku stamps the record with the user, the function, the trace id and the consent it found, and writes it when the call finishes. Each sink that names the event gets it; with no sink at all it is logged at debug level. The function call is also a span with the same trace id, exported when PIKKU_OTLP_ENDPOINT is set.'

export function AnalyticsFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" mark={{ y: 72, text: 'completeCheckout', width: 170 }} lines={[{ y: 122, text: 'analytics.record(' }, { y: 146, text: 'checkout_completed' }, { y: 200, text: 'one line', kind: 'note' }]} />, title: 'A function', lines: ['records what', 'happened'] },
        { art: <Record />, title: 'The record', lines: ['with who, where', 'and which trace'], via: 'at the end' },
      ]}
      fork={{
        note: 'to the sinks',
        items: [
          { art: <Tick />, label: 'A sink you wrote', text: 'if it names the event' },
          { art: <Tick tone="ochre" />, label: 'pikku_analytics_events', text: 'kept by pikku dev' },
          { art: <Hold />, label: 'No sink yet', text: 'the logger, at debug' },
        ],
      }}
      aside="and the call itself is a span"
    />
  )
}

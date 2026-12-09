import React from 'react'
import { Scene, pig } from '@/components/Story/Scene'
import { Cross, Sheet, Tick } from '@/components/Story/props'

/* The calendar flag at ten percent, with one account pinned on: three callers, three answers. */

/** The flag's row as the store keeps it. */
function Row() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="120" cy="124" rx="130" ry="112" />
      <path className="ink ink-fill" d="M22 22 L216 18 L218 224 L24 228 Z" />
      <text className="sc-label" x="120" y="56" textAnchor="middle">calendar</text>
      <path className="ink ink-thin" d="M38 70 L202 67" />
      <text className="sc-mono sc-small" x="40" y="100">enabled: true</text>
      <text className="sc-mono sc-small" x="40" y="128">rolloutPercent: 10</text>
      <text className="sc-mono sc-small" x="40" y="156">overrides:</text>
      <text className="sc-mono sc-small" x="56" y="180">org_wholesale: true</text>
      <text className="sc-note" x="196" y="214" textAnchor="end">set by an operator</text>
    </g>
  )
}

const TITLE = 'listDeliverySlots asks for the orders:read scope and names the calendar flag. The store’s row for calendar is enabled, at ten percent, with the wholesale organization pinned on. A shopper from org_wholesale gets the slots through the override. A shopper whose organization hashes into the ten percent gets them too. Everyone else is refused with 503, FeatureUnavailableError. A caller without orders:read is refused with 403 before the flag is read.'

export function FlagsFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" mark={{ y: 72, text: 'listDeliverySlots', width: 170 }} lines={[{ y: 122, text: "scopes: orders:read", kind: 'small' }, { y: 150, text: "featureFlag:", kind: 'small' }, { y: 172, text: "'calendar'", kind: 'small' }, { y: 208, text: 'scopes first', kind: 'note' }]} />, title: 'The function', lines: ['names its flag'] },
        { art: <Row />, title: 'The switch', lines: ['read from the store,', 'cached for seconds'], via: 'each call' },
      ]}
      fork={{
        note: 'for each caller',
        items: [
          { art: <Tick />, label: 'org_wholesale', text: 'pinned on: the slots' },
          { art: <Tick tone="ochre" />, label: 'In the ten percent', text: 'by organization: the slots' },
          { art: <Cross />, label: 'Everyone else', text: '503, switched off' },
        ],
      }}
      aside="no orders:read? a 403 before the flag is read"
    />
  )
}

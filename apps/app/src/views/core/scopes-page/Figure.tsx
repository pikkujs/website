import React from 'react'
import { Name, Scene, pig } from '@/components/Story/Scene'

/* orders:cancel from the tree it is declared in, through the support role, onto a session, to the
   check in front of cancelOrder. */

/** The declared tree of scopes. */
function ScopeTree() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="116" cy="124" rx="126" ry="110" />
      <path className="ink ink-fill" d="M22 16 L176 12 L212 46 L214 226 L24 230 Z" />
      <path className="ink ink-thin" d="M176 12 L178 45 L212 46" />
      <text className="sc-mono sc-small" x="40" y="46">defineScope</text>
      <text className="sc-mono" x="40" y="86">orders</text>
      <path className="ink ink-thin" d="M52 96 L53 202 M53 122 L68 122 M53 162 L68 162 M53 202 L68 202" />
      <text className="sc-mono" x="76" y="127">orders:read</text>
      <Name x={140} y={167} width={138}>orders:cancel</Name>
      <text className="sc-mono" x="76" y="207">orders:refund</text>
    </g>
  )
}

/** A folder named for the role, with the scopes it holds sticking out. */
function RoleFolder() {
  return (
    <g style={pig('ochre')}>
      <ellipse className="wash" cx="122" cy="126" rx="126" ry="110" />
      <path className="ink ink-fill" d="M28 52 L96 50 L110 68 L212 66 L214 214 L30 218 Z" />
      <g transform="rotate(-5 112 70)">
        <path className="ink ink-fill" d="M44 30 L192 28 L193 112 L45 114 Z" />
        <Name x={118} y={62} width={138}>orders:cancel</Name>
      </g>
      <g transform="rotate(3 124 100)">
        <path className="ink ink-fill" d="M52 80 L204 82 L203 146 L53 144 Z" />
        <text className="sc-mono" x="128" y="108" textAnchor="middle">orders:refund</text>
      </g>
      <path className="ink ink-fill" d="M22 124 L220 120 L212 220 L30 224 Z" />
      <text className="sc-title" x="121" y="170" textAnchor="middle">support</text>
      <text className="sc-mono sc-small" x="121" y="200" textAnchor="middle">defineSystemRole</text>
    </g>
  )
}

/** The signed-in user's card, listing what they were granted. */
function SessionCard() {
  return (
    <g style={pig('slate')}>
      <ellipse className="wash" cx="120" cy="126" rx="130" ry="110" />
      <path className="ink ink-fill" d="M18 34 L220 30 L222 218 L20 222 Z" />
      <path className="ink ink-fill ink-thin" d="M98 20 L140 19 L141 44 L99 45 Z" />
      <circle className="ink" cx="58" cy="78" r="15" />
      <path className="ink" d="M34 120 C 36 92, 80 90, 83 119 Z" />
      <path className="ink ink-thin" d="M100 76 C 130 74, 160 78, 196 75 M100 100 C 120 98, 140 102, 164 99" />
      <path className="ink ink-thin" d="M32 134 L208 131" />
      <text className="sc-mono sc-small" x="36" y="155">session.scopes</text>
      <Name x={106} y={183} width={138}>orders:cancel</Name>
      <text className="sc-mono" x="106" y="208" textAnchor="middle">orders:refund</text>
      <path className="ink ink-clay" d="M186 178 L193 186 L208 166" />
    </g>
  )
}

function DoorOpen() {
  return (
    <g style={pig('moss')}>
      <ellipse className="wash" cx="45" cy="50" rx="52" ry="46" />
      <path className="ink ink-fill" d="M18 92 L18 12 L70 10 L71 91 Z" />
      <path className="ink ink-fill" d="M18 12 L48 24 L49 82 L18 92 Z" />
      <path className="ink ink-thin" d="M41 52 L42 54" />
      <path className="ink ink-clay" d="M54 52 L84 51 M74 42 L86 51 L75 61" />
    </g>
  )
}

function DoorShut() {
  return (
    <g style={pig('clay')}>
      <ellipse className="wash" cx="45" cy="50" rx="52" ry="46" />
      <path className="ink ink-fill" d="M18 92 L18 12 L70 10 L71 91 Z" />
      <path className="ink ink-thin" d="M58 52 L59 54" />
      <path className="ink ink-clay" d="M10 34 L78 68 M78 32 L10 70" />
    </g>
  )
}

const TITLE = 'orders:cancel is declared in a tree with defineScope, bundled into the support role with defineSystemRole, and granted to a user, so it is on session.scopes. cancelOrder asks for it: a session holding it goes on to cancelOrder, and a session without it gets a 403 before your code runs.'

export function ScopesFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <ScopeTree />, title: 'A scope', lines: ['what can be done,', 'declared in code'] },
        { art: <RoleFolder />, title: 'A role', lines: ['a named set of scopes', 'that ships with your code'], via: 'in a' },
        { art: <SessionCard />, title: 'A session', lines: ['what this user', 'was granted'], via: 'gives' },
      ]}
      fork={{
        note: 'checked',
        items: [
          { art: <DoorOpen />, label: 'cancelOrder', text: 'past the scope check' },
          { art: <DoorShut />, label: '403', text: 'without the scope' },
        ],
      }}
      aside="all of them typed"
    />
  )
}

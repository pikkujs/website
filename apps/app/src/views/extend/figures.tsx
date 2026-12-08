import React from 'react'
import { Scene, pig } from '@/components/Story/Scene'
import { Cross, MiniServer, MiniWindow, Parcel, Sheet, Tick } from '@/components/Story/props'

/* The how-it-works scenes for the addon pages, each following one thing in the online shop. Station art is
   240 × 240, fork pictures 90 × 100 (see Scene.tsx). */

/** A small sheet of paper, for a fork: something written down. */
const MiniSheet = ({ tone = 'ochre' as const }) => (
  <g style={pig(tone)}>
    <ellipse className="wash" cx="44" cy="50" rx="52" ry="44" />
    <path className="ink ink-fill" d="M20 14 L62 12 L74 24 L75 86 L21 88 Z" />
    <path className="ink ink-thin" d="M62 12 L63 24 L74 24 M30 40 L64 39 M30 54 L60 53 M30 68 L52 67" />
  </g>
)

/* ── overview ─────────────────────────────────────────────────────────── */

export function OverviewFigure() {
  return (
    <Scene
      describe="A package, @pikku/addon-stripe, holds functions, the services they use and the secrets they read. One wireAddon call names it stripe. From there its functions are part of your app as stripe:refundCreate and the rest, they answer only to the session and scopes you set, or the same contract is called on a server of its own."
      stations={[
        { art: <Parcel tone="ochre" mark={{ y: 40, text: 'addon-stripe', width: 128 }} rows={['functions', 'services', 'secrets it reads']} />, title: 'A package', lines: ['someone else’s,', 'or your own'] },
        { art: <Sheet tone="moss" mark={{ y: 112, text: 'stripe', width: 74 }} lines={[{ y: 70, text: 'wireAddon({' }, { y: 150, text: 'scopes: [ … ]' }, { y: 190, text: '})' }]} />, title: 'One wiring', lines: ['its name becomes', 'the namespace'], via: 'named' },
      ]}
      fork={{
        note: 'then',
        items: [
          { art: <MiniWindow />, label: 'in your app', text: 'stripe:refundCreate' },
          { art: <Tick />, label: 'behind your rules', text: 'session and scopes' },
          { art: <MiniServer />, label: 'or elsewhere', text: 'on its own server' },
        ],
      }}
    />
  )
}

/* ── reuse ────────────────────────────────────────────────────────────── */

export function ReuseFigure() {
  return (
    <Scene
      describe="The shop's invoicing functions, invoiceForOrder among them, move into a package of their own, @acme/addon-invoicing, with the services and secrets they need. The shop wires it back in as invoicing, and the next app can wire the same package under a name of its own."
      stations={[
        { art: <Sheet tone="rose" mark={{ y: 108, text: 'invoiceForOrder', width: 150 }} lines={[{ y: 60, text: 'the shop', kind: 'label' }, { y: 160, text: 'listOrders' }, { y: 192, text: 'createOrder' }]} />, title: 'Part of the shop', lines: ['invoicing, tangled', 'in with the rest'] },
        { art: <Parcel tone="ochre" mark={{ y: 40, text: 'addon-invoicing', width: 150 }} rows={['invoiceForOrder', 'its services', 'its secrets']} />, title: 'A package of its own', lines: ['pikku new addon'], via: 'moved' },
      ]}
      fork={{
        note: 'wired by',
        items: [
          { art: <MiniWindow tone="rose" />, label: 'the shop', text: 'as invoicing:' },
          { art: <MiniWindow tone="slate" />, label: 'the next app', text: 'under its own name' },
        ],
      }}
    />
  )
}

/* ── security ─────────────────────────────────────────────────────────── */

export function SecurityFigure() {
  return (
    <Scene
      describe="A call to the reports addon must first have the session and scopes the wiring sets. Inside your process, the addon's secrets, credentials, files and calls to other addons are narrowed to what it declared or you granted. Your variables, database and other services reach it as they are. Its code is not isolated from environment variables, the filesystem or the network."
      stations={[
        { art: <Sheet tone="moss" mark={{ y: 112, text: 'reports', width: 86 }} lines={[{ y: 70, text: 'wireAddon({' }, { y: 150, text: "auth: true" }, { y: 178, text: "scopes: [ … ]" }]} />, title: 'The gate', lines: ['session and scopes', 'on every call'] },
        { art: <Parcel tone="ochre" mark={{ y: 40, text: 'addon-reports', width: 136 }} rows={['its functions', 'its services']} />, title: 'In your process', lines: ['it runs beside', 'your own code'], via: 'then' },
      ]}
      fork={{
        note: 'what it reaches',
        items: [
          { art: <Tick />, label: 'narrowed', text: 'secrets, credentials' },
          { art: <MiniSheet />, label: 'passed as is', text: 'variables, database' },
          { art: <Cross />, label: 'not limited', text: 'env, files, network' },
        ],
      }}
      aside="a wiring, not a sandbox"
    />
  )
}

/* ── remote ───────────────────────────────────────────────────────────── */

export function RemoteFigure() {
  return (
    <Scene
      describe="The shop wires the CRM addon with wireRemoteAddon and calls crm:contactGet. Pikku posts the call over HTTPS with a bearer token from the secret the shop named. On the CRM's own server, only functions in its remote contract answer, and the result comes back to the shop."
      stations={[
        { art: <Sheet tone="rose" mark={{ y: 112, text: 'crm:contactGet', width: 146 }} lines={[{ y: 70, text: 'rpc.invoke(' }, { y: 170, text: 'the shop', kind: 'label' }]} />, title: 'The shop calls it', lines: ['like any addon'] },
        { art: <Sheet tone="slate" lines={[{ y: 62, text: 'POST', kind: 'label' }, { y: 104, text: 'Authorization:' }, { y: 132, text: 'Bearer …' }, { y: 180, text: 'CRM_API_KEY', kind: 'small' }]} />, title: 'Over HTTPS', lines: ['with the token', 'you named'], via: 'sent' },
        { art: <Parcel tone="ochre" mark={{ y: 40, text: 'crm server', width: 120 }} rows={['contactGet  remote', 'everything else: no']} />, title: 'On its own server', lines: ['only the contract', 'answers'], via: 'to' },
      ]}
      aside="its code never runs in your process"
    />
  )
}

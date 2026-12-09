import React from 'react'
import { SectionHead } from '@/components/Story/Hero'
import { CALLER_ROWS, SERVER_ROWS, type StatusRow } from './content'
import './statuses.css'

/** One ledger page: a status, the classes that answer with it, and when they are thrown. */
function Ledger({ title, note, rows, tone }: { title: string; note: string; rows: StatusRow[]; tone: string }) {
  return (
    <div className="er-ledger" style={{ '--pig': `var(--color-${tone})` } as React.CSSProperties}>
      <h3 className="display er-ledger-h">{title}</h3>
      <p className="note er-ledger-note">{note}</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Status</th>
            <th scope="col">Class</th>
            <th scope="col">When</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.names[0]}>
              <td className="er-status">{r.status}</td>
              <td className="er-names">{r.names.map((n) => <code key={n}>{n}</code>)}</td>
              <td className="er-when">{r.when}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Statuses() {
  return (
    <section id="statuses" className="sh-band sh-alt" aria-labelledby="h-statuses">
      <div className="sh-wrap">
        <SectionHead
          id="h-statuses"
          title="Every class in @pikku/core/errors, and its status."
          lede="Import any of them and throw it. Most are yours to use; a few Pikku throws itself when something is set up wrong, and their messages say what to fix."
          note="the 4xx are the caller’s, the 5xx ours"
        />
        <div className="er-ledgers">
          <Ledger title="The caller’s side" note="message and payload reach the caller" rows={CALLER_ROWS} tone="moss" />
          <Ledger title="Our side" note="in production, only the registered message" rows={SERVER_ROWS} tone="rose" />
        </div>
      </div>
    </section>
  )
}

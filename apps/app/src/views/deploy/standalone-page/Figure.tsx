import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { MiniServer, MiniWindow, Parcel, Slips } from '@/components/Story/props'

/* The shop itself, packed into one file and carried to a machine. */

const TITLE = 'The shop is a folder of functions, a built web app and SQL migrations. pikku deploy apply --provider standalone packs the API, the web app and the cron and queue workers into one executable called after the project, with the migrations beside it. The same file runs on a server, or rides inside a desktop app.'

export function StandaloneFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Slips tone="slate" rows={[{ label: 'functions', hint: 'cancelOrder, …' }, { label: 'apps/app/dist', hint: 'the built web app' }, { label: 'db/sqlite', hint: 'migrations' }]} />, title: 'The shop', lines: ['as it sits in your repo'] },
        { art: <Parcel tone="clay" rows={['the API', 'the web app', 'cron and queues']} />, title: 'One file', lines: ['a Bun executable, with', 'migrations beside it'], via: 'compiles' },
      ]}
      fork={{
        note: 'copy it',
        items: [
          { art: <MiniServer />, label: 'A server', text: 'run the file' },
          { art: <MiniWindow />, label: 'A desktop app', text: 'as its sidecar' },
        ],
      }}
      aside="with SQLite or Postgres"
    />
  )
}

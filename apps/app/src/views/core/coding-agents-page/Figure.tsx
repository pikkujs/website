import React from 'react'
import { Scene } from '@/components/Story/Scene'
import { Console, Cross, Sheet, Tick } from '@/components/Story/props'

/* The restock email: what the agent knows, what it reads, and the queue that says when it is done. */

const TITLE = 'pikku skills install puts Pikku’s skills in the agent’s folder. pikku meta and pikku graph read the shop’s own functions, tables and wires, and pikku doc the installed API. The task is a change on a local queue: the agent claims it, can ask a person a question, and pikku changes done refuses to close it until the commit carries its Change-Id and pikku check passes.'

export function CodingAgentsFigure() {
  return (
    <Scene
      describe={TITLE}
      stations={[
        { art: <Sheet tone="moss" lines={[{ y: 40, text: '.claude/skills', kind: 'small' }, { y: 88, text: 'pikku-wiring' }, { y: 114, text: 'pikku-kysely' }, { y: 140, text: 'pikku-workflow' }, { y: 166, text: '…' }, { y: 204, text: 'how Pikku works', kind: 'note' }]} />, title: 'What it knows', lines: ['skills, installed', 'from the CLI'] },
        { art: <Console tone="slate" lines={[{ y: 110, text: 'meta grep restock', kind: 'small' }, { y: 140, text: 'meta db restockAlert', kind: 'small' }, { y: 170, text: 'graph listDue…', kind: 'small' }]} />, title: 'What it reads', lines: ['your project,', 'not a guess'], via: 'pikku' },
        { art: <Sheet tone="ochre" lines={[{ y: 40, text: 'pikku-changes', kind: 'small' }, { y: 92, text: '#1 restock email', kind: 'small' }, { y: 124, text: 'claimed', kind: 'body' }, { y: 150, text: 'needs answer?', kind: 'body' }, { y: 204, text: 'one queue', kind: 'note' }]} />, title: 'The task', lines: ['claimed, asked', 'about, finished'], via: 'changes' },
      ]}
      fork={{
        note: 'done?',
        items: [
          { art: <Tick />, label: 'Change-Id, check passes', text: 'the change is done' },
          { art: <Cross />, label: 'pikku check fails', text: 'refused' },
        ],
      }}
      aside="the same commands you run yourself"
    />
  )
}

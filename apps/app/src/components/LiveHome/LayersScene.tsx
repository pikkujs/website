import { Pk } from '@pikku/theme-brand'

const APPS = ['Web', 'iOS & Android', 'Desktop', 'CLI', 'MCP']
const PIECES = ['Database', 'Queue', 'Scheduler', 'Email', 'Secrets', 'AI']
/** How the world reaches a function. */
const WIRES = ['HTTP', 'WebSockets', 'queues', 'cron', 'triggers', 'MCP', 'agents', 'CLI', 'workflows']
/** What goes with the function onto every one of them. */
const CHECKS = ['auth', 'permissions', 'validation', 'middleware', 'versioning', 'typed errors']

export function LayersScene() {
  return (
    <>
      <svg viewBox="0 0 1000 640" className="hidden md:block w-full h-auto" role="img" aria-labelledby="layT">
        <title id="layT">
          A layer cake. On top, five apps: web, iOS and Android, desktop, CLI and MCP. In the middle,
          a wide layer labelled Pikku with an orange chameleon. It lists the ways in to a function
          (HTTP, WebSockets, queues, cron, triggers, MCP, agents, CLI and workflows) and what goes with
          every call (auth, permissions, validation, middleware, versioning and typed errors).
          Underneath, six swappable pieces: database, queue, scheduler, email, secrets and AI.
          Dotted lines join every app to the middle and the middle to every piece.
        </title>
        <path
          d="M34 196 Q32 176 66 174 L934 170 Q970 172 970 202 L968 432 Q966 456 934 456 L66 458 Q32 456 34 428 Z"
          fill="#e8b48f"
          opacity=".4"
          filter="url(#wash)"
        />
        <g fill="none" stroke="var(--paper-text)" strokeWidth="2.2" strokeLinecap="round" className="march" filter="url(#rough)">
          {APPS.map((_, i) => (
            <path key={i} d={`M${115 + i * 192.5} 122 Q ${(115 + i * 192.5 + 444 + i * 18) / 2} 134, ${444 + i * 18} 172`} />
          ))}
          {PIECES.map((_, i) => (
            <path key={i} d={`M${91 + i * 160} 520 Q ${(91 + i * 160 + 430 + i * 20) / 2} 508, ${430 + i * 20} 456`} />
          ))}
        </g>
        <g stroke="var(--paper-text)" strokeWidth="2.2" strokeLinejoin="round" fill="var(--paper-bg-alt)" filter="url(#rough)">
          {APPS.map((_, i) => (
            <path key={i} d={`M${40 + i * 192.5} 24 L${190 + i * 192.5} 20 L${192 + i * 192.5} 110 L${38 + i * 192.5} 114 Z`} />
          ))}
          {PIECES.map((_, i) => (
            <path key={i} d={`M${24 + i * 160} 532 L${158 + i * 160} 530 L${160 + i * 160} 610 L${22 + i * 160} 612 Z`} fill={i % 2 ? 'var(--paper-bg-dark)' : 'var(--paper-bg-alt)'} />
          ))}
        </g>
        <g fontSize="30" fill="var(--paper-text)" textAnchor="middle">
          {APPS.map((a, i) => (
            <text key={a} x={115 + i * 192.5} y="76" fontSize={a.length > 9 ? 24 : 30}>{a}</text>
          ))}
          {PIECES.map((p, i) => (
            <text key={p} x={91 + i * 160} y="580" fontSize="27">{p}</text>
          ))}
        </g>
        <Pk x={70} y={222} width={130} height={130} color="#c2410c" />
        <text x="135" y="404" fontSize="44" fill="#c2410c" textAnchor="middle">Pikku</text>
        <g fontSize="30" textAnchor="start">
          <text x="280" y="256" fill="#c2410c">every way in</text>
          <text x="280" y="298" fontSize="26" fill="#5f5143">HTTP · WebSockets · queues</text>
          <text x="280" y="332" fontSize="26" fill="#5f5143">cron · triggers · MCP</text>
          <text x="280" y="366" fontSize="26" fill="#5f5143">agents · CLI · workflows</text>
          <text x="640" y="256" fill="#c2410c">goes with every call</text>
          <text x="640" y="298" fontSize="26" fill="#5f5143">auth · permissions</text>
          <text x="640" y="332" fontSize="26" fill="#5f5143">validation · middleware</text>
          <text x="640" y="366" fontSize="26" fill="#5f5143">versioning · typed errors</text>
        </g>
      </svg>
      <div className="md:hidden grid gap-4">
        <div className="flex flex-wrap gap-2">
          {APPS.map((a) => (
            <span key={a} className="chip">{a}</span>
          ))}
        </div>
        <div className="grid gap-3 rounded-2xl p-4" style={{ background: 'color-mix(in srgb, var(--color-clay) 14%, transparent)' }}>
          <div className="flex items-center gap-3 text-clay hand text-3xl">
            <Pk className="w-14 h-14" /> Pikku
          </div>
          <p className="hand text-xl text-clay m-0">every way in</p>
          <div className="flex flex-wrap gap-2">
            {WIRES.map((w) => (
              <span key={w} className="chip">{w}</span>
            ))}
          </div>
          <p className="hand text-xl text-clay m-0">goes with every call</p>
          <div className="flex flex-wrap gap-2">
            {CHECKS.map((c) => (
              <span key={c} className="chip">{c}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {PIECES.map((p) => (
            <span key={p} className="chip" style={{ background: 'var(--paper-bg-dark)' }}>{p}</span>
          ))}
        </div>
      </div>
    </>
  )
}

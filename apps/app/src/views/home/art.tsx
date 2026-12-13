import React from 'react'
import { Pk } from '@pikku/theme-brand'

/* Small drawings for the homepage tiles. Ink is the ink token; the tile's group pigment (--pig) is the accent. */

function Art({ w = 240, h = 140, children }: { w?: number; h?: number; children: React.ReactNode }) {
  return <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true">{children}</svg>
}

/** A slightly wonky box, as if drawn freehand. */
const box = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + 1} L${x + w} ${y} L${x + w - 1} ${y + h} L${x + 1} ${y + h - 1} Z`

function Hand({ x, y, children, pig, size }: { x: number; y: number; children: string; pig?: boolean; size?: number }) {
  return (
    <text className={`hand${pig ? ' hand-pig' : ''}`} x={x} y={y} textAnchor="middle" style={size ? { fontSize: size } : undefined}>
      {children}
    </text>
  )
}

/** The lead tile: one function, called from both sides. */
export const FunctionArt = () => {
  const left = [['HTTP', 34], ['queue', 90], ['cron', 146]] as const
  const right = [['MCP', 34], ['agent', 90], ['CLI', 146]] as const
  return (
    <Art w={420} h={180}>
      <ellipse className="wash" cx="210" cy="90" rx="92" ry="74" />
      {left.map(([word, y]) => (
        <g key={word}>
          <Hand x={42} y={y + 7}>{word}</Hand>
          <path className="ink ink-pig" d={`M80 ${y} C 112 ${y}, 120 90, 150 90`} />
        </g>
      ))}
      {right.map(([word, y]) => (
        <g key={word}>
          <Hand x={378} y={y + 7}>{word}</Hand>
          <path className="ink ink-pig" d={`M340 ${y} C 308 ${y}, 300 90, 270 90`} />
        </g>
      ))}
      <path className="ink" d="M142 84 L152 90 L142 96 M278 84 L268 90 L278 96" />
      <path className="ink ink-fill" d={box(156, 38, 108, 104)} />
      <Pk x={166} y={46} width={88} height={88} color="var(--color-clay)" />
    </Art>
  )
}

/** Web, desktop and mobile. */
export const AppsArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(14, 14, 116, 74)} />
    <path className="ink" d="M14 30 H130 M72 88 V102 M52 103 H92" />
    {[24, 33, 42].map((x) => <circle key={x} className="fill-pig" cx={x} cy="22" r="2.6" />)}
    <path className="ink ink-thin" d="M28 46 H96 M28 58 H112 M28 70 H80" />
    <path className="ink ink-fill" d={box(150, 12, 44, 80)} />
    <path className="ink" d="M166 82 L178 83" />
  </Art>
)

/** One function, with the clients written from it pinned around it. */
export const SdkArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(92, 40, 56, 62)} />
    <path className="ink ink-thin" d="M102 58 H138 M102 70 H130 M102 82 H134" />
    {([['fetch', 14, 22], ['RPC', 14, 98], ['React', 166, 22], ['WS', 166, 98]] as const).map(([word, x, y]) => (
      <g key={word}>
        <path className="ink ink-pig" d={x < 100 ? `M74 ${y + 10} C 84 ${y + 10}, 84 71, 92 71` : `M166 ${y + 10} C 156 ${y + 10}, 156 71, 148 71`} />
        <path className="ink ink-fill" d={box(x, y, 60, 22)} />
        <text className="mono" x={x + 30} y={y + 15} textAnchor="middle">{word}</text>
      </g>
    ))}
  </Art>
)

/** A terminal window with a command typed into it. */
export const CliArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(40, 18, 160, 106)} />
    <path className="ink" d="M40 38 H200" />
    {[52, 62, 72].map((x) => <circle key={x} className="fill-pig" cx={x} cy="28" r="2.6" />)}
    <path className="ink ink-pig" d="M54 54 L64 61 L54 68" />
    <text className="mono" x="76" y="66">shop items</text>
    <path className="ink ink-thin" d="M54 86 H148 M54 100 H174" />
    <path className="ink ink-pig" d="M54 114 H68" />
  </Art>
)

/** HTTP, queues, cron and triggers: four ways a call starts. */
export const WiresArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(10, 30, 52, 32)} />
    <text className="mono" x="36" y="51" textAnchor="middle">GET</text>
    <path className="ink ink-fill" d={box(86, 44, 46, 30)} />
    <path className="ink ink-fill" d={box(80, 36, 46, 30)} />
    <path className="ink ink-fill" d={box(74, 28, 46, 30)} />
    <path className="ink ink-pig" d="M74 29 L97 46 L120 28" />
    <circle className="ink ink-fill" cx="164" cy="46" r="23" />
    <path className="ink ink-pig" d="M164 46 V31 M164 46 L174 53" />
    <path className="ink ink-fill" d="M214 18 L198 50 H210 L202 76 L228 40 H215 Z" />
    <path className="ink ink-pig" d="M214 18 L198 50 H210 L202 76" />
    <Hand x={36} y={110} size={19}>HTTP</Hand>
    <Hand x={102} y={110} size={19}>queues</Hand>
    <Hand x={164} y={110} size={19}>cron</Hand>
    <Hand x={210} y={110} size={19}>triggers</Hand>
  </Art>
)

/** An agent asks, a workflow runs, and MCP plugs into both. */
export const AiArt = () => (
  <Art>
    <path className="ink ink-fill" d="M12 14 L118 12 L120 52 L50 54 L36 68 L38 54 L14 54 Z" />
    <Hand x={66} y={41}>agent</Hand>
    {[[30, 100], [88, 100], [146, 82], [146, 120], [208, 100]].map(([x, y], i) => (
      <circle key={i} className={`ink ink-fill${i === 4 ? ' ink-pig' : ''}`} cx={x} cy={y} r="11" />
    ))}
    <path className="ink ink-pig" d="M41 100 H77 M99 96 L135 84 M99 104 L135 118 M157 84 L197 97 M157 118 L197 104" />
    <path className="ink" d="M60 66 C 66 78, 76 84, 84 88" />
    <path className="ink ink-fill" d={box(168, 14, 46, 34)} />
    <path className="ink" d="M180 14 V4 M202 14 V4 M191 48 V64" />
    <Hand x={191} y={38} size={18}>MCP</Hand>
  </Art>
)

/** Two ends, talking both ways at once. */
export const SocketArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(12, 34, 64, 56)} />
    <path className="ink ink-fill" d={box(164, 34, 64, 56)} />
    <Hand x={44} y={68} size={19}>app</Hand>
    <Hand x={196} y={68} size={19}>server</Hand>
    <path className="ink ink-pig" d="M86 50 H152 M142 42 L154 50 L142 58 M154 76 H88 M98 68 L86 76 L98 84" />
    <path className="ink ink-thin ink-dash" d="M30 112 C 90 110, 150 114, 210 112" />
  </Art>
)

/** Ready-made blocks dropping onto your app. */
export const AddonsArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(16, 82, 208, 44)} />
    <Hand x={120} y={111}>your app</Hand>
    <path className="ink ink-fill" d={box(30, 52, 50, 30)} />
    <path className="ink ink-fill" d={box(92, 52, 50, 30)} />
    <path className="ink ink-fill ink-pig" d={box(164, 8, 50, 30)} />
    <path className="ink ink-pig" d="M189 15 V31 M181 23 H197" />
    <path className="ink ink-dash" d="M189 44 V74" />
    <path className="ink" d="M183 68 L189 76 L195 68" />
  </Art>
)

/** A database, files and email, handed to the function. */
export const ServicesArt = () => (
  <Art>
    <ellipse className="ink ink-fill" cx="50" cy="28" rx="28" ry="9" />
    <path className="ink" d="M22 28 V76 C 22 88, 78 88, 78 76 V28" />
    <path className="ink ink-thin" d="M22 52 C 22 62, 78 62, 78 52" />
    <path className="ink ink-fill" d="M104 18 H140 L152 30 V84 H104 Z" />
    <path className="ink" d="M140 18 V30 H152" />
    <path className="ink ink-thin ink-pig" d="M114 46 H142 M114 58 H138 M114 70 H132" />
    <path className="ink ink-fill" d={box(172, 36, 58, 42)} />
    <path className="ink ink-pig" d="M172 37 L201 60 L230 36" />
    <Hand x={50} y={116}>database</Hand>
    <Hand x={128} y={116}>files</Hand>
    <Hand x={201} y={116}>email</Hand>
  </Art>
)

/** Two versions side by side, the old one still running. */
export const VersionArt = () => (
  <Art>
    <path className="ink" d="M20 48 C 80 47, 150 50, 220 48" />
    <path className="ink ink-dash" d="M66 48 C 90 48, 90 96, 118 96 H220" />
    {[[42, 48, 'v1'], [150, 48, 'v2']].map(([x, y, v]) => (
      <g key={v as string}>
        <circle className="ink ink-fill" cx={x as number} cy={y as number} r="12" />
        <Hand x={x as number} y={28}>{v as string}</Hand>
      </g>
    ))}
    <circle className="ink ink-fill ink-pig" cx="196" cy="48" r="12" />
    <Hand x={196} y={28} pig>v3</Hand>
    <Hand x={170} y={124} size={19}>old callers</Hand>
  </Art>
)

/** Layers a call passes through, with the check at the centre. */
export const SecurityArt = () => (
  <Art>
    <path className="ink ink-dash" d={box(30, 8, 180, 124)} />
    <path className="ink" d={box(58, 20, 124, 100)} />
    <path className="ink ink-fill" d="M120 30 L150 42 C 148 76, 138 96, 120 108 C 102 96, 92 76, 90 42 Z" />
    <path className="ink ink-pig" d="M106 68 L117 80 L136 56" />
  </Art>
)

/** People using the app, and a checklist of what broke. */
export const VirtualUsersArt = () => (
  <Art>
    {[36, 96].map((x, i) => (
      <g key={x}>
        <circle className={`ink ink-fill${i === 1 ? ' ink-pig' : ''}`} cx={x} cy="46" r="16" />
        <path className={`ink${i === 1 ? ' ink-pig' : ''}`} d={`M${x - 26} 112 C ${x - 22} 74, ${x + 22} 74, ${x + 26} 112`} />
      </g>
    ))}
    <path className="ink ink-fill" d={box(146, 16, 78, 108)} />
    <path className="ink" d="M170 12 H200 V22 H170 Z" />
    <path className="ink ink-pig" d="M156 46 L162 52 L172 40 M156 74 L162 80 L172 68" />
    <path className="ink ink-clay" d="M157 96 L169 108 M169 96 L157 108" />
    <path className="ink ink-thin" d="M182 47 H212 M182 75 H210 M182 103 H206" />
  </Art>
)

/** A trace: one call, broken into its spans. */
export const TelemetryArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(24, 20, 160, 16)} />
    <path className="ink ink-fill" d={box(40, 44, 72, 16)} />
    <path className="ink ink-fill ink-pig" d={box(80, 68, 96, 16)} />
    <path className="ink ink-fill" d={box(118, 92, 50, 16)} />
    <path className="ink" d="M18 120 C 90 119, 160 122, 226 120" />
    {[60, 110, 160, 210].map((x) => <path key={x} className="ink ink-thin" d={`M${x} 116 L${x + 1} 124`} />)}
    <Hand x={210} y={36} pig>OTLP</Hand>
  </Art>
)

/** One build, three places to run it. */
export const DeployArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(12, 30, 64, 60)} />
    <text className="mono" x="44" y="65" textAnchor="middle">.exe</text>
    <path className="ink ink-fill" d="M110 86 C 88 86, 88 58, 112 60 C 114 36, 152 34, 156 56 C 178 54, 182 86, 160 86 Z" />
    {[30, 52, 74].map((y) => (
      <g key={y}>
        <path className="ink ink-fill" d={box(184, y, 46, 18)} />
        <circle className="fill-pig" cx="194" cy={y + 9} r="3" />
      </g>
    ))}
    <Hand x={44} y={118}>binary</Hand>
    <Hand x={134} y={118}>serverless</Hand>
    <Hand x={207} y={118}>server</Hand>
  </Art>
)

/** A run log: steps ticked off, a crash, and the run carrying on. */
export const WorkflowArt = () => (
  <Art>
    {[18, 48, 78].map((y, i) => (
      <g key={y}>
        <path className="ink ink-fill" d={box(14, y, 132, 24)} />
        <path className={`ink${i < 2 ? ' ink-pig' : ''}`} d={i < 2 ? `M24 ${y + 12} L30 ${y + 18} L40 ${y + 6}` : `M24 ${y + 8} L36 ${y + 17} M36 ${y + 8} L24 ${y + 17}`} />
      </g>
    ))}
    <path className="ink ink-thin" d="M52 30 L120 31 M52 60 L112 61 M52 90 L104 91" />
    <path className="ink ink-fill" d="M178 20 L164 52 H176 L168 78 L192 44 H180 Z" />
    <path className="ink ink-pig" d="M150 112 C 180 116, 206 106, 222 84 M212 86 L222 84 L224 96" />
    <Hand x={186} y={132} size={18}>carries on</Hand>
  </Art>
)

/** A table sheet, a migration, and the drum it goes into. */
export const TablesArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(12, 20, 74, 90)} />
    <path className="ink" d="M12 40 H86" />
    <path className="ink ink-thin" d="M36 20 V110 M12 63 H86 M12 86 H86" />
    <path className="ink ink-pig" d="M96 64 H134 M124 56 L136 64 L124 72" />
    <ellipse className="ink ink-fill" cx="186" cy="34" rx="40" ry="12" />
    <path className="ink ink-fill" d="M146 34 V94 C 146 110, 226 110, 226 94 V34" />
    <path className="ink ink-thin" d="M146 56 C 146 70, 226 70, 226 56 M146 78 C 146 92, 226 92, 226 78" />
    <Hand x={50} y={132} size={19}>tables.ts</Hand>
    <Hand x={186} y={132} size={19}>database</Hand>
  </Art>
)

/** A row of columns, the personal one covered and locked. */
export const PrivateArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(14, 32, 212, 46)} />
    <path className="ink" d="M76 32 V78 M164 32 V78" />
    <path className="ink ink-thin" d="M26 55 H62 M178 55 H212" />
    <path className="ink ink-pig" d="M88 62 L100 48 M102 62 L114 48 M116 62 L128 48 M130 62 L142 48 M144 62 L152 52" />
    <path className="ink ink-fill ink-pig" d={box(103, 104, 34, 28)} />
    <path className="ink ink-pig" d="M110 104 V97 C 110 85, 130 85, 130 97 V104" />
    <Hand x={120} y={22} size={19}>email · pii</Hand>
  </Art>
)

/** Your app and a server far off, joined by one line carrying a token. */
export const RemoteArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(14, 30, 72, 70)} />
    <path className="ink ink-thin" d="M26 50 H74 M26 66 H66 M26 82 H58" />
    <path className="ink ink-fill" d={box(160, 18, 66, 40)} />
    <path className="ink ink-fill" d={box(160, 64, 66, 40)} />
    <path className="ink ink-pig" d="M172 38 H176 M172 84 H176" />
    <path className="ink ink-dash" d="M88 64 C 112 40, 132 86, 158 60" />
    <path className="ink ink-fill ink-pig" d={box(108, 52, 26, 18)} />
    <Hand x={50} y={126} size={19}>your app</Hand>
    <Hand x={193} y={128} size={19}>its server</Hand>
  </Art>
)

/** The safety net: a few calls falling, caught before they reach the ground. */
export const NetArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(30, 12, 56, 24)} />
    <path className="ink ink-fill ink-pig" d={box(150, 22, 64, 24)} />
    <path className="ink ink-thin" d="M58 40 V58 M182 50 V64" />
    <path className="ink" d="M14 70 C 70 104, 170 104, 226 70" />
    <path className="ink ink-thin" d="M40 84 L64 70 M64 92 L96 72 M96 98 L130 74 M130 98 L162 74 M162 92 L192 72 M192 84 L214 72 M40 84 L66 98 M64 72 L100 98 M96 74 L132 98 M130 74 L166 96 M162 74 L196 90" />
    <Hand x={120} y={132} size={19}>caught at build time</Hand>
  </Art>
)

/** A scenario written as steps, each ticked as it runs. */
export const TestsArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(40, 10, 160, 112)} />
    {[30, 56, 82].map((y, i) => (
      <g key={y}>
        <path className={`ink${i < 3 ? ' ink-pig' : ''}`} d={`M54 ${y + 2} L60 ${y + 8} L70 ${y - 4}`} />
        <path className="ink ink-thin" d={`M82 ${y + 2} H${172 - i * 18}`} />
      </g>
    ))}
    <Hand x={120} y={116} size={18}>given · when · then</Hand>
  </Art>
)

/** An answer with a grade written beside it. */
export const ScoresArt = () => (
  <Art>
    <path className="ink ink-fill" d="M16 22 C 60 14, 130 16, 156 24 C 166 46, 166 74, 154 90 C 120 96, 80 96, 56 94 L 34 116 L 40 92 C 24 88, 16 84, 14 78 C 8 60, 8 40, 16 22 Z" />
    <path className="ink ink-thin" d="M34 46 H138 M34 64 H120" />
    <ellipse className="ink ink-pig" cx="196" cy="62" rx="30" ry="22" />
    <Hand x={196} y={70} size={22} pig>0.9</Hand>
    <Hand x={196} y={124} size={18}>graded later</Hand>
  </Art>
)

/** A signed letter arriving on the left, a queue in the middle, and one leaving on the right. */
export const WebhooksArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(10, 40, 50, 34)} />
    <path className="ink" d="M11 41 L35 60 L59 40" />
    <path className="ink ink-pig" d="M64 58 C 74 56, 80 60, 90 58 M82 51 L91 58 L83 65" />
    {[0, 1, 2].map((i) => (
      <path key={i} className={`ink ink-fill${i === 2 ? ' ink-pig' : ''}`} d={box(98 + i * 15, 44, 11, 28)} />
    ))}
    <path className="ink ink-pig" d="M146 58 C 156 56, 162 60, 172 58 M164 51 L173 58 L165 65" />
    <g transform="rotate(-8 204 56)">
      <path className="ink ink-fill" d={box(178, 40, 50, 34)} />
      <path className="ink" d="M179 41 L203 60 L227 40" />
    </g>
    <Hand x={35} y={110}>in</Hand>
    <Hand x={120} y={110}>queued</Hand>
    <Hand x={204} y={110} pig>signed</Hand>
  </Art>
)

/** A React component on the left, the finished email on the right. */
export const EmailArt = () => (
  <Art>
    <path className="ink ink-fill" d={box(18, 18, 84, 92)} />
    <Hand x={60} y={44}>{'<Email />'}</Hand>
    <path className="ink ink-thin" d="M32 64 H88 M32 78 H76 M32 92 H82" />
    <path className="ink ink-pig" d="M110 64 C 124 61, 134 67, 148 64 M139 56 L149 64 L140 72" />
    <path className="ink ink-fill" d={box(158, 36, 66, 46)} />
    <path className="ink ink-pig" d="M159 37 L191 62 L223 36" />
    <Hand x={191} y={110}>sent</Hand>
  </Art>
)

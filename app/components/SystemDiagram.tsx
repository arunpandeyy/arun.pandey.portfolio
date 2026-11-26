/**
 * A small live architecture sketch: client → API → cache / database / chain,
 * with request "packets" travelling along each link.
 */
const nodes = [
  { id: 'client', x: 107, y: 22, label: 'client', sub: 'react · next' },
  { id: 'api', x: 107, y: 128, label: 'api', sub: 'node · fastapi', focus: true },
  { id: 'cache', x: 4, y: 238, label: 'cache', sub: 'redis' },
  { id: 'db', x: 107, y: 238, label: 'db', sub: 'postgres' },
  { id: 'chain', x: 210, y: 238, label: 'chain', sub: 'evm · web3' },
]

const links = [
  { id: 'l1', d: 'M150 62 L150 128', dur: '1.8s', begin: '0s' },
  { id: 'l2', d: 'M150 168 L47 238', dur: '2.2s', begin: '0.6s' },
  { id: 'l3', d: 'M150 168 L150 238', dur: '2s', begin: '1.1s' },
  { id: 'l4', d: 'M150 168 L253 238', dur: '2.4s', begin: '0.3s' },
]

export default function SystemDiagram() {
  return (
    <svg viewBox="0 0 300 290" className="h-full w-full" role="img" aria-label="Architecture sketch: client to API to cache, database and blockchain">
      {links.map((l) => (
        <path key={l.id} id={l.id} d={l.d} className="link-dash fill-none stroke-subtle" strokeWidth="1.25" />
      ))}

      {links.map((l) => (
        <circle key={`p-${l.id}`} r="3.5" className="fill-accent">
          <animateMotion dur={l.dur} begin={l.begin} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
            <mpath href={`#${l.id}`} />
          </animateMotion>
        </circle>
      ))}

      {nodes.map((n) => (
        <g key={n.id}>
          {n.focus && (
            <rect x={n.x - 6} y={n.y - 6} width="98" height="52" strokeWidth="1.5" className="node-pulse fill-none stroke-accent" />
          )}
          <rect
            x={n.x}
            y={n.y}
            width="86"
            height="40"
            className={n.focus ? 'fill-accent stroke-accent' : 'fill-surface stroke-line-strong'}
            strokeWidth="1.25"
          />
          <text x={n.x + 43} y={n.y + 17} textAnchor="middle" fontSize="10" fontWeight="600" letterSpacing="1.5" className={`font-mono ${n.focus ? 'fill-accent-fg' : 'fill-fg'}`}>
            {n.label.toUpperCase()}
          </text>
          <text x={n.x + 43} y={n.y + 30} textAnchor="middle" fontSize="8" className={`font-mono ${n.focus ? 'fill-accent-fg/85' : 'fill-subtle'}`}>
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  )
}

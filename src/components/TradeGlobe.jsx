export default function TradeGlobe({ className = '', stroke = '#B87333', dots = 14 }) {
  const routeArcs = [
    'M60 120 C 130 40, 240 40, 310 110',
    'M60 120 C 150 200, 240 210, 310 150',
    'M120 60 C 180 110, 220 150, 260 200',
    'M80 180 C 140 150, 200 120, 290 90',
  ]

  return (
    <svg viewBox="0 0 360 240" className={className} fill="none" aria-hidden="true">
      <g stroke={stroke} strokeOpacity="0.34" strokeWidth="0.9">
        <ellipse cx="185" cy="120" rx="120" ry="108" />
        <ellipse cx="185" cy="120" rx="120" ry="72" strokeOpacity="0.18" />
        <ellipse cx="185" cy="120" rx="120" ry="36" strokeOpacity="0.14" />
        <ellipse cx="185" cy="120" rx="80" ry="108" strokeOpacity="0.18" />
        <ellipse cx="185" cy="120" rx="40" ry="108" strokeOpacity="0.14" />
        <path d="M65 120h240" strokeOpacity="0.2" />
      </g>

      <g stroke={stroke} strokeWidth="1" strokeOpacity="0.55" strokeDasharray="3 6">
        {routeArcs.map((d) => (
          <path key={d} d={d} className="animate-[marquee_1s_linear_infinite]" style={{ animation: 'none' }} />
        ))}
      </g>

      <g fill={stroke}>
        {Array.from({ length: dots }).map((_, index) => {
          const angle = (index / dots) * Math.PI * 2
          const x = 185 + Math.cos(angle) * (index % 2 === 0 ? 100 : 74)
          const y = 120 + Math.sin(angle) * (index % 2 === 0 ? 92 : 68)
          return <circle key={index} cx={x.toFixed(1)} cy={y.toFixed(1)} r={index % 3 === 0 ? 2.4 : 1.4} fillOpacity={0.8} />
        })}
      </g>

      <g fill={stroke} fillOpacity="0.9">
        <circle cx="92" cy="98" r="3" />
        <circle cx="258" cy="84" r="3" />
        <circle cx="210" cy="176" r="3" />
      </g>
    </svg>
  )
}

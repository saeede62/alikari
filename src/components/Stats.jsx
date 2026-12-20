const stats = [
  { value: '1998', label: 'Founded in Rotterdam' },
  { value: '32', label: 'Export markets' },
  { value: '12,000 t', label: 'Shipped each year' },
  { value: '100%', label: 'Traceable supply' },
]

export default function Stats() {
  return (
    <section className="stats" aria-label="ALIKARI in numbers">
      <div className="wrap">
        <div className="stats__grid">
          {stats.map((stat) => (
            <div className="stats__item" key={stat.label}>
              <span className="stats__value">{stat.value}</span>
              <span className="stats__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

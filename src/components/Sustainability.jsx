const badges = [
  { label: 'Water', copy: 'Drip irrigation on 70% of partner farms' },
  { label: 'Fair', copy: 'Multi-season pricing agreed before sowing' },
  { label: 'Light', copy: 'Recycled and fully recyclable packaging' },
]

export default function Sustainability() {
  return (
    <section className="section" id="sustainability">
      <div className="wrap sustain__grid">
        <div className="sustain__copy">
          <p className="eyebrow">Responsibility</p>

          <h2 className="h2">Partnerships that last for generations.</h2>

          <p className="lede">
            Long-term contracts give growers the confidence to invest in their
            land — better irrigation, gentler harvesting, healthier soil. The
            result is steadier quality for our buyers and a living for the
            families who grow it.
          </p>

          <p className="lede">
            We ship full containers rather than part-loads, consolidate routes
            wherever the calendar allows and favour recycled packaging —
            trimming emissions without ever touching quality.
          </p>

          <div className="sustain__badges">
            {badges.map((badge) => (
              <p className="sustain__badge" key={badge.label}>
                <span>{badge.label}</span>
                {badge.copy}
              </p>
            ))}
          </div>
        </div>

        <div className="media sustain__media img-lift">
          <img
            src="/images/team.jpg"
            alt="ALIKARI team reviewing a shipment in a bright, sunlit office"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

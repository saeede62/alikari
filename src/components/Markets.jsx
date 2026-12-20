import { useI18n } from '../i18n/index.jsx'

export default function Markets() {
  const { t } = useI18n()

  return (
    <section className="markets" id="markets">
      <div className="wrap markets__grid">
        <div className="markets__copy">
          <p className="eyebrow">{t.markets.eyebrow}</p>
          <h2 className="h2">{t.markets.title}</h2>
          <p className="lede">{t.markets.text}</p>

          <dl className="markets__stats">
            {t.markets.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="markets__map" aria-hidden="true" />
      </div>
    </section>
  )
}

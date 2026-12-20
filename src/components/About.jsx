import { useI18n } from '../i18n/index.jsx'
import { ArrowRightIcon } from './icons.jsx'

export default function About() {
  const { t } = useI18n()

  return (
    <section className="about" id="about">
      <div className="wrap about__grid">
        <div className="about__media">
          <img src="/images/office-team.jpg" alt={t.about.title} loading="lazy" />
        </div>

        <div className="about__copy">
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h2 className="h2">{t.about.title}</h2>
          <p className="lede">{t.about.text}</p>

          <ul className="about__facts">
            {t.about.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>

          <a className="link-arrow" href="#contact">
            {t.about.cta}
            <ArrowRightIcon size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

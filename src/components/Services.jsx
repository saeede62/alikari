import { useI18n } from '../i18n/index.jsx'
import {
  ArrowRightIcon,
  GlobeIcon,
  HandshakeIcon,
  SearchIcon,
  ShieldIcon,
  TruckIcon,
  UsersIcon,
} from './icons.jsx'

const icons = [GlobeIcon, HandshakeIcon, SearchIcon, UsersIcon, ShieldIcon, TruckIcon]

export default function Services() {
  const { t } = useI18n()

  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="services__panel">
          <div className="services__intro">
            <div className="services__media">
              <img
                src="/images/truck-highway.jpg"
                alt={t.services.title}
                loading="lazy"
              />
            </div>
            <div className="services__copy">
              <p className="eyebrow eyebrow--light">{t.services.eyebrow}</p>
              <h2 className="h2">{t.services.title}</h2>
              <p>{t.services.text}</p>
              <a className="btn btn--gold" href="#contact">
                {t.services.cta}
                <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>

          <ul className="services__list">
            {t.services.items.map((item, i) => {
              const Icon = icons[i] || GlobeIcon
              return (
                <li className="service-item" id={`service-${i}`} key={item.title}>
                  <span className="service-item__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="service-item__title">{item.title}</h3>
                    <p className="service-item__text">{item.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

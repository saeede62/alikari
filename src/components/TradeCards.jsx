import { useI18n } from '../i18n/index.jsx'
import { ArrowRightIcon } from './icons.jsx'

export default function TradeCards() {
  const { t } = useI18n()

  return (
    <section className="trade" aria-label={t.trade.export.label}>
      <div className="wrap trade__grid">
        <article className="trade-card" id="trade-export">
          <div className="trade-card__body">
            <p className="trade-card__label">{t.trade.export.label}</p>
            <h2 className="trade-card__title">{t.trade.export.title}</h2>
            <p className="trade-card__text">{t.trade.export.text}</p>
            <a className="link-arrow" href="#products">
              {t.trade.export.cta}
              <ArrowRightIcon size={16} />
            </a>
          </div>
          <div className="trade-card__media">
            <img
              src="/images/export-flatlay.jpg"
              alt={t.trade.export.title}
              loading="lazy"
            />
          </div>
        </article>

        <article className="trade-card trade-card--reverse" id="trade-import">
          <div className="trade-card__body">
            <p className="trade-card__label">{t.trade.import.label}</p>
            <h2 className="trade-card__title">{t.trade.import.title}</h2>
            <p className="trade-card__text">{t.trade.import.text}</p>
            <a className="link-arrow" href="#contact">
              {t.trade.import.cta}
              <ArrowRightIcon size={16} />
            </a>
          </div>
          <div className="trade-card__media">
            <img
              src="/images/import-ship.jpg"
              alt={t.trade.import.title}
              loading="lazy"
            />
          </div>
        </article>
      </div>
    </section>
  )
}

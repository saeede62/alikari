import { useI18n } from '../i18n/index.jsx'
import { ArrowRightIcon, MailIcon, PhoneIcon, GlobeIcon, PinIcon } from './icons.jsx'

export default function Contact() {
  const { t } = useI18n()

  return (
    <section className="contact" id="contact">
      <div className="wrap contact__grid">
        <div className="contact__copy">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2 className="h2">{t.contact.title}</h2>
          <p className="lede">{t.contact.text}</p>
          <a className="btn btn--gold" href="mailto:info@alikari.com">
            {t.contact.cta}
            <ArrowRightIcon size={16} />
          </a>
        </div>

        <ul className="contact__details">
          <li>
            <span className="contact__icon" aria-hidden="true">
              <PhoneIcon size={18} />
            </span>
            <div>
              <span className="contact__label">{t.contact.phone}</span>
              <a href="tel:+989120223241">+98 912 022 3241</a>
              <a href="tel:+984133331010">+98 41 3333 1010</a>
            </div>
          </li>
          <li>
            <span className="contact__icon" aria-hidden="true">
              <MailIcon size={18} />
            </span>
            <div>
              <span className="contact__label">{t.contact.email}</span>
              <a href="mailto:info@alikari.com">info@alikari.com</a>
            </div>
          </li>
          <li>
            <span className="contact__icon" aria-hidden="true">
              <GlobeIcon size={18} />
            </span>
            <div>
              <span className="contact__label">{t.contact.web}</span>
              <a href="https://www.alikari.com" rel="noreferrer">
                www.alikari.com
              </a>
            </div>
          </li>
          <li>
            <span className="contact__icon" aria-hidden="true">
              <PinIcon size={18} />
            </span>
            <div>
              <span className="contact__label">{t.contact.address}</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}

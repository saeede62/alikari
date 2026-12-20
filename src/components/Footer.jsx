import { useState } from 'react'
import { useI18n } from '../i18n/index.jsx'
import Brand from './Brand.jsx'
import Modal from './Modal.jsx'
import {
  FacebookIcon,
  GlobeIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from './icons.jsx'

const socials = [
  { key: 'whatsapp', href: 'https://wa.me/989120223241', Icon: WhatsAppIcon },
  { key: 'linkedin', href: 'https://www.linkedin.com/company/alikari', Icon: LinkedInIcon },
  { key: 'instagram', href: 'https://www.instagram.com/alikari', Icon: InstagramIcon },
  { key: 'facebook', href: 'https://www.facebook.com/alikari', Icon: FacebookIcon },
  { key: 'youtube', href: 'https://www.youtube.com/@alikari', Icon: YouTubeIcon },
]

export default function Footer() {
  const { t } = useI18n()
  const [legal, setLegal] = useState(null)

  const sitemap = [
    { label: t.nav.about, href: '#about' },
    { label: t.trade.export.label, href: '#trade-export' },
    { label: t.trade.import.label, href: '#trade-import' },
    { label: t.products.title, href: '#products' },
    { label: t.services.title, href: '#services' },
    { label: t.nav.markets, href: '#markets' },
    { label: t.nav.contact, href: '#contact' },
  ]

  return (
    <footer className="footer">
      <div className="wrap footer__top">
        <div className="footer__brand">
          <Brand />
          <p className="footer__tagline">{t.footer.tagline}</p>
        </div>

        <div className="footer__contact">
          <a href="tel:+989120223241">
            <PhoneIcon size={16} />
            +98 912 022 3241
          </a>
          <a href="tel:+984133331010">
            <PhoneIcon size={16} />
            +98 41 3333 1010
          </a>
          <a href="mailto:info@alikari.com">
            <MailIcon size={16} />
            info@alikari.com
          </a>
          <a href="https://www.alikari.com" rel="noreferrer">
            <GlobeIcon size={16} />
            www.alikari.com
          </a>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {sitemap.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer__social">
          {socials.map(({ key, href, Icon }) => (
            <a
              key={key}
              href={href}
              aria-label={t.footer.social[key]}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>

      <div className="wrap footer__bottom">
        <p>
          © {new Date().getFullYear()} {t.brand.name}. {t.footer.rights} |{' '}
          {t.footer.company}
        </p>
        <div className="footer__legal">
          <button type="button" onClick={() => setLegal('privacy')}>
            {t.footer.links.privacy}
          </button>
          <button type="button" onClick={() => setLegal('terms')}>
            {t.footer.links.terms}
          </button>
          <button type="button" onClick={() => setLegal('sitemap')}>
            {t.footer.links.sitemap}
          </button>
        </div>
      </div>

      <Modal
        open={legal !== null}
        onClose={() => setLegal(null)}
        label={legal ? t.footer.links[legal] : ''}
        closeLabel={t.misc.close}
        className="modal__panel--legal"
      >
        {legal === 'sitemap' ? (
          <div className="legal">
            <h3 className="h2">{t.footer.links.sitemap}</h3>
            <ul className="legal__links">
              {sitemap.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setLegal(null)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          legal && (
            <div className="legal">
              <h3 className="h2">{t.footer.links[legal]}</h3>
              <p>{legal === 'privacy' ? t.footer.privacy : t.footer.terms}</p>
            </div>
          )
        )}
      </Modal>
    </footer>
  )
}

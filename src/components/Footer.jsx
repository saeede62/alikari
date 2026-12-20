import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { languages } from '../i18n/languages'
import { categories } from '../data/catalog'
import { company } from '../data/company'
import Logo from './Logo'
import TradeGlobe from './TradeGlobe'
import { ArrowUpRight, Mail, MapPin, Phone } from './icons'

export default function Footer() {
  const { t, setLocale, locale } = useI18n()
  const year = new Date().getFullYear()

  const navLinks = [
    { to: '/', key: 'home' },
    { to: '/about', key: 'about' },
    { to: '/export', key: 'export' },
    { to: '/import', key: 'import' },
    { to: '/products', key: 'products' },
    { to: '/services', key: 'services' },
    { to: '/markets', key: 'markets' },
    { to: '/contact', key: 'contact' },
  ]

  return (
    <footer className="relative overflow-hidden bg-charcoal text-ivory">
      <div className="pointer-events-none absolute -end-24 top-0 h-[520px] w-[620px] opacity-[0.16]">
        <TradeGlobe className="h-full w-full" />
      </div>
      <div className="absolute inset-x-0 top-0 thread" />

      <div className="shell relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-4">
          <Link to="/" aria-label="ALIKARI">
            <Logo className="text-ivory" />
          </Link>
          <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-ivory/55">{t('footer.about')}</p>
          <p className="mt-6 font-display text-xl italic text-copper-light">{t('footer.tagline')}</p>
          <div className="mt-7 flex gap-2.5">
            {company.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={item.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-[10px] uppercase tracking-widest text-ivory/60 transition-colors duration-300 hover:border-copper hover:text-copper-light"
              >
                {item.short}
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-[10px] font-medium uppercase tracking-[0.3em] text-copper-light">
            {t('footer.navTitle')}
          </h3>
          <ul className="mt-5 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.key}>
                <Link
                  to={link.to}
                  className="text-[13.5px] text-ivory/60 transition-colors duration-300 hover:text-ivory"
                >
                  {t(`nav.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-[10px] font-medium uppercase tracking-[0.3em] text-copper-light">
            {t('footer.divisionsTitle')}
          </h3>
          <ul className="mt-5 space-y-2.5">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/export/${category.slug}`}
                  className="text-[13.5px] text-ivory/60 transition-colors duration-300 hover:text-ivory"
                >
                  {t(`catalog.categories.${category.slug}.name`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-[10px] font-medium uppercase tracking-[0.3em] text-copper-light">
            {t('footer.contactTitle')}
          </h3>
          <ul className="mt-5 space-y-3.5 text-[13.5px] text-ivory/60">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper/80" />
              <span>{company.address}</span>
            </li>
            <li>
              <a href={`tel:${company.phoneHref}`} className="flex items-start gap-2.5 hover:text-ivory">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-copper/80" />
                <span dir="ltr">{company.phone}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex items-start gap-2.5 hover:text-ivory">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper/80" />
                <span dir="ltr">{company.email}</span>
              </a>
            </li>
          </ul>

          <h3 className="mt-8 text-[10px] font-medium uppercase tracking-[0.3em] text-copper-light">
            {t('footer.languagesTitle')}
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLocale(lang.code)}
                className={`text-start text-[12.5px] transition-colors duration-300 hover:text-ivory ${
                  lang.code === locale ? 'text-copper-light' : 'text-ivory/50'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-ivory/10">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-[11px] text-ivory/40 md:flex-row">
          <p>
            © {year} {t('brand.name')}. {t('footer.rights')}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 uppercase tracking-[0.2em] transition-colors hover:text-copper-light"
          >
            {t('cta.getInTouch')}
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </footer>
  )
}

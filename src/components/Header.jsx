import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { categories, importSlugs } from '../data/catalog'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { ArrowRight, ChevronDown, Close, Menu } from './icons'

export default function Header() {
  const { t } = useI18n()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileSection, setMobileSection] = useState(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      setOpenMenu(null)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const links = [
    { to: '/', key: 'home' },
    { to: '/about', key: 'about' },
    { to: '/export', key: 'export', menu: 'export' },
    { to: '/import', key: 'import', menu: 'import' },
    { to: '/products', key: 'products' },
    { to: '/services', key: 'services' },
    { to: '/markets', key: 'markets' },
    { to: '/contact', key: 'contact' },
  ]

  const solid = scrolled || mobileOpen

  return (
    <>
      <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-silk ${
        solid ? 'glass border-b border-champagne/15' : 'bg-gradient-to-b from-black/45 to-transparent'
      }`}
    >
      <div className="shell flex h-[74px] items-center justify-between gap-6 xl:h-[86px]">
        <Link to="/" className="text-ivory" aria-label="ALIKARI">
          <Logo className="transition-opacity duration-300 hover:opacity-85" />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" onMouseLeave={() => setOpenMenu(null)}>
          {links.map((link) => (
            <div key={link.key} className="relative" onMouseEnter={() => setOpenMenu(link.menu || null)}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `relative flex items-center gap-1.5 px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 ${
                    isActive ? 'text-copper-light' : 'text-ivory/80 hover:text-ivory'
                  }`
                }
              >
                {t(`nav.${link.key}`)}
                {link.menu && <ChevronDown className="h-3 w-3 opacity-60" />}
              </NavLink>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <LanguageSwitcher tone="dark" />
          </div>
          <Link to="/contact" className="btn-copper hidden !px-5 !py-2.5 !text-[11px] xl:inline-flex">
            {t('cta.getInTouch')}
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t('common.close') : t('common.menu')}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-copper-light hover:text-copper-light xl:hidden"
          >
            {mobileOpen ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop mega panels */}
      {openMenu === 'export' && (
        <div
          className="hidden border-t border-champagne/10 bg-charcoal/95 backdrop-blur-2xl xl:block"
          onMouseEnter={() => setOpenMenu('export')}
        >
          <div className="shell grid grid-cols-12 gap-10 py-8">
            <div className="col-span-3">
              <p className="eyebrow text-copper-light">
                <span className="eyebrow-line" />
                {t('exportPage.eyebrow')}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ivory/60">{t('exportPage.lead')}</p>
              <Link
                to="/export"
                className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-copper-light hover:text-ivory"
              >
                {t('cta.viewAll')}
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
            </div>
            <div className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-1">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/export/${category.slug}`}
                  className="group flex items-center justify-between border-b border-ivory/8 py-3 text-[13px] text-ivory/75 transition-colors hover:text-copper-light"
                >
                  <span>{t(`catalog.categories.${category.slug}.name`)}</span>
                  <ArrowRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:opacity-100 rtl:rotate-180" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {openMenu === 'import' && (
        <div
          className="hidden border-t border-champagne/10 bg-charcoal/95 backdrop-blur-2xl xl:block"
          onMouseEnter={() => setOpenMenu('import')}
        >
          <div className="shell grid grid-cols-12 gap-10 py-8">
            <div className="col-span-3">
              <p className="eyebrow text-copper-light">
                <span className="eyebrow-line" />
                {t('importPage.eyebrow')}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ivory/60">{t('importPage.lead')}</p>
              <Link
                to="/import"
                className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-copper-light hover:text-ivory"
              >
                {t('cta.viewAll')}
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
            </div>
            <div className="col-span-9 grid grid-cols-2 gap-x-8">
              {importSlugs.map((slug) => (
                <Link
                  key={slug}
                  to={`/import/${slug}`}
                  className="group flex items-center justify-between border-b border-ivory/8 py-3 text-[13px] text-ivory/75 transition-colors hover:text-copper-light"
                >
                  <span>{t(`importPage.offerings.${importSlugs.indexOf(slug)}.title`)}</span>
                  <ArrowRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:opacity-100 rtl:rotate-180" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      </header>

      {/* The drawer lives outside the header: the header's backdrop-filter would
          otherwise become the containing block for a fixed child. */}
      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[74px] z-[60] overflow-y-auto bg-charcoal xl:hidden">
          <div className="shell flex min-h-full flex-col py-8">
            <nav className="flex flex-col">
              {links.map((link) => {
                const hasMenu = link.menu
                const expanded = mobileSection === link.menu
                return (
                  <div key={link.key} className="border-b border-ivory/10">
                    <div className="flex items-center justify-between">
                      <NavLink
                        to={link.to}
                        className={({ isActive }) =>
                          `flex-1 py-4 font-display text-2xl ${isActive ? 'text-copper-light' : 'text-ivory'}`
                        }
                      >
                        {t(`nav.${link.key}`)}
                      </NavLink>
                      {hasMenu && (
                        <button
                          type="button"
                          onClick={() => setMobileSection(expanded ? null : link.menu)}
                          aria-label={t(`nav.${link.key}`)}
                          aria-expanded={expanded}
                          className="p-2 text-ivory/60"
                        >
                          <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </div>
                    {hasMenu && expanded && (
                      <div className="pb-4">
                        {(link.menu === 'export' ? categories.map((c) => c.slug) : importSlugs).map((slug, index) => (
                          <Link
                            key={slug}
                            to={link.menu === 'export' ? `/export/${slug}` : `/import/${slug}`}
                            className="block py-2 text-[15px] text-ivory/60 hover:text-copper-light"
                          >
                            {link.menu === 'export'
                              ? t(`catalog.categories.${slug}.name`)
                              : t(`importPage.offerings.${index}.title`)}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </nav>

            <div className="mt-8 flex flex-col gap-5">
              <LanguageSwitcher tone="dark" align="start" />
              <Link to="/contact" className="btn-copper w-full">
                {t('cta.getInTouch')}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { useI18n } from '../i18n/index.jsx'
import Brand from './Brand.jsx'
import SearchOverlay from './SearchOverlay.jsx'
import { ChevronDownIcon, CloseIcon, MenuIcon, SearchIcon } from './icons.jsx'

export default function Header() {
  const { t, lang, setLang, locales, localeOrder } = useI18n()
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [active, setActive] = useState('#top')
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)

  const items = useMemo(() => {
    const productItems = t.products.items.map((item, i) => ({
      label: item.name,
      href: `#product-${i}`,
    }))
    const importItems = [3, 4, 5, 6, 8].map((i) => ({
      label: t.products.items[i].name,
      href: `#product-${i}`,
    }))
    const serviceItems = t.services.items.map((service, i) => ({
      label: service.title,
      href: `#service-${i}`,
    }))

    return [
      { key: 'home', href: '#top' },
      { key: 'about', href: '#about' },
      { key: 'export', href: '#trade-export', menu: productItems },
      { key: 'import', href: '#trade-import', menu: importItems },
      {
        key: 'products',
        href: '#products',
        menu: [
          { label: t.products.title, href: '#products' },
          { label: t.trade.export.label, href: '#trade-export' },
          { label: t.trade.import.label, href: '#trade-import' },
        ],
      },
      { key: 'services', href: '#services', menu: serviceItems },
      { key: 'markets', href: '#markets' },
      { key: 'contact', href: '#contact' },
    ]
  }, [t])

  useEffect(() => {
    const onDocumentClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setOpenMenu(null)
        setLangOpen(false)
      }
    }
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setLangOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('click', onDocumentClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onDocumentClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    const ids = ['top', 'about', 'trade-export', 'products', 'services', 'markets', 'contact']
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      let current = '#top'
      ids.forEach((id) => {
        const node = document.getElementById(id)
        if (node && node.getBoundingClientRect().top <= 160) current = `#${id}`
      })
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeAll = () => {
    setOpenMenu(null)
    setLangOpen(false)
    setMobileOpen(false)
  }

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}
      >
      <div className="wrap site-header__inner">
        <Brand onClick={closeAll} />

        <nav className="nav" aria-label="Main">
          {items.map((item) => (
            <div
              className={`nav__item${openMenu === item.key ? ' nav__item--open' : ''}`}
              key={item.key}
              onMouseEnter={() => item.menu && (setOpenMenu(item.key), setLangOpen(false))}
              onMouseLeave={() => item.menu && setOpenMenu(null)}
            >
              <a
                className={`nav__link${active === item.href ? ' nav__link--active' : ''}`}
                href={item.href}
                aria-current={active === item.href ? 'page' : undefined}
                onClick={() => setOpenMenu(null)}
              >
                {t.nav[item.key]}
              </a>

              {item.menu && (
                <button
                  className="nav__caret"
                  type="button"
                  aria-expanded={openMenu === item.key}
                  aria-label={t.nav[item.key]}
                  onClick={() => setOpenMenu(openMenu === item.key ? null : item.key)}
                >
                  <ChevronDownIcon size={13} />
                </button>
              )}

              {item.menu && openMenu === item.key && (
                <ul className="nav__menu">
                  {item.menu.map((entry) => (
                    <li key={`${entry.href}-${entry.label}`}>
                      <a href={entry.href} onClick={() => setOpenMenu(null)}>
                        {entry.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>

        <div className="site-header__actions">
          <div className="lang">
            <button
              className="lang__button"
              type="button"
              aria-expanded={langOpen}
              aria-label={t.misc.language}
              onClick={(event) => {
                event.stopPropagation()
                setOpenMenu(null)
                setLangOpen((value) => !value)
              }}
            >
              <span>{t.short}</span>
              <ChevronDownIcon size={12} />
            </button>

            {langOpen && (
              <ul className="lang__menu">
                {localeOrder.map((code) => (
                  <li key={code}>
                    <button
                      type="button"
                      className={code === lang ? 'is-active' : undefined}
                      aria-current={code === lang ? 'true' : undefined}
                      onClick={() => {
                        setLang(code)
                        setLangOpen(false)
                      }}
                    >
                      {locales[code].langName}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            className="icon-button"
            type="button"
            aria-label={t.search.title}
            onClick={() => setSearchOpen(true)}
          >
            <SearchIcon size={17} />
          </button>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? t.misc.close : t.misc.menu}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
        </div>
      </header>

      <div id="mobile-nav" className={`mobile-nav${mobileOpen ? ' mobile-nav--open' : ''}`}>
        <ul className="mobile-nav__list">
          {items.map((item) => (
            <li key={item.key}>
              {item.menu ? (
                <details className="mobile-nav__group">
                  <summary>
                    <span>{t.nav[item.key]}</span>
                    <ChevronDownIcon size={15} />
                  </summary>
                  <div className="mobile-nav__sub">
                    <a href={item.href} onClick={closeAll}>
                      {t.nav[item.key]}
                    </a>
                    {item.menu.map((entry) => (
                      <a
                        key={`${entry.href}-${entry.label}`}
                        href={entry.href}
                        onClick={closeAll}
                      >
                        {entry.label}
                      </a>
                    ))}
                  </div>
                </details>
              ) : (
                <a href={item.href} onClick={closeAll}>
                  {t.nav[item.key]}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="mobile-nav__footer">
          <p className="mobile-nav__label">{t.misc.language}</p>
          <div className="mobile-nav__langs">
            {localeOrder.map((code) => (
              <button
                key={code}
                type="button"
                className={code === lang ? 'is-active' : undefined}
                onClick={() => setLang(code)}
              >
                {locales[code].short}
              </button>
            ))}
          </div>
          <button
            className="btn btn--gold btn--block"
            type="button"
            onClick={() => {
              closeAll()
              setSearchOpen(true)
            }}
          >
            {t.search.title}
          </button>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

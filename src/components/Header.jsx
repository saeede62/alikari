import { useEffect, useState } from 'react'

const links = [
  { href: '#story', label: 'Story' },
  { href: '#trade', label: 'Export & Import' },
  { href: '#products', label: 'Products' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-header${solid ? ' site-header--solid' : ''}`}>
      <div className="wrap site-header__inner">
        <a className="brand" href="#top" aria-label="ALIKARI home">
          <span className="brand__mark">Alikari</span>
          <span className="brand__tag">Export &amp; Import</span>
        </a>

        <nav className="nav" aria-label="Main">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a className="btn btn--solid" href="#contact">
            Request a quotation
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle__lines" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`mobile-nav${open ? ' mobile-nav--open' : ''}`}
      >
        <ul className="mobile-nav__list">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="btn btn--solid"
              href="#contact"
              onClick={() => setOpen(false)}
            >
              Request a quotation
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

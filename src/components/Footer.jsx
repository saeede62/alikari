const links = [
  { href: '#story', label: 'Story' },
  { href: '#trade', label: 'Export & Import' },
  { href: '#products', label: 'Products' },
  { href: '#process', label: 'Process' },
  { href: '#sustainability', label: 'Responsibility' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__top">
          <div>
            <span className="brand__mark">Alikari</span>
            <p className="site-footer__tagline">
              Export and import of premium agricultural goods. Sourced in
              sunlight, delivered on time.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} ALIKARI. All rights reserved.</span>
          <span>Photography by Unsplash &amp; Pexels</span>
        </div>
      </div>
    </footer>
  )
}

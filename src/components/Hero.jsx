export default function Hero() {
  return (
    <section className="hero" id="top">
      <img
        className="hero__img"
        src="/images/hero-wheat.jpg"
        alt="Golden wheat field glowing in natural sunlight under a bright sky"
        fetchpriority="high"
      />
      <div className="hero__wash" aria-hidden="true" />

      <div className="wrap hero__inner">
        <p className="eyebrow">Export · Import · Global trade</p>

        <h1>
          Rooted in the harvest.
          <br />
          Trusted across borders.
        </h1>

        <p className="hero__lede">
          ALIKARI sources premium agricultural goods from sunlit farms and
          delivers them — through modern facilities and dependable freight — to
          partners in more than thirty countries.
        </p>

        <div className="hero__actions">
          <a className="btn btn--solid" href="#trade">
            Explore our trade
          </a>
          <a className="btn btn--ghost" href="#contact">
            Request a quotation
          </a>
        </div>

        <div className="hero__meta">
          <span>Est. 1998</span>
          <span>Rotterdam · Dubai · Hamburg</span>
          <span>ISO 22000 certified</span>
        </div>
      </div>
    </section>
  )
}

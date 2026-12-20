const facts = [
  'Direct relationships with more than 140 family farms',
  'Offices in Rotterdam, Dubai and Hamburg',
  'ISO 22000 and HACCP certified operations',
]

export default function Story() {
  return (
    <section className="section" id="story">
      <div className="wrap story__grid">
        <div>
          <div className="media story__media img-lift">
            <img
              src="/images/field-sun.jpg"
              alt="Sunlit dry grass field with distant mountains in warm daylight"
              loading="lazy"
            />
          </div>
          <p className="story__caption">Harvest season · Danube Basin</p>
        </div>

        <div className="story__copy">
          <p className="eyebrow">Our story</p>

          <h2 className="h2">
            A trading house built on daylight, detail and long relationships.
          </h2>

          <p className="lede">
            ALIKARI began in 1998 with a single warehouse and a simple
            conviction: agricultural trade should be as transparent as the
            fields it starts in. Today we source, grade and ship premium produce
            for wholesalers, processors and retail groups across Europe, the
            Gulf and East Asia.
          </p>

          <p className="lede">
            We work directly with growers we have known for years, in regions
            chosen for sun, soil and craft. Every lot is inspected in daylight,
            documented in full and packed to travel — so what leaves the farm
            arrives exactly as intended.
          </p>

          <div className="story__facts">
            {facts.map((fact) => (
              <p className="story__fact" key={fact}>
                {fact}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

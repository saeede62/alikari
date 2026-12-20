const services = [
  {
    number: '01',
    title: 'Fresh Agricultural Products',
    copy: 'Pistachios, medjool dates, citrus and cereals — harvested at peak season, cooled and graded within hours of picking.',
    image: '/images/produce.jpg',
    alt: 'Fresh oranges in a wooden crate under bright sunlight',
  },
  {
    number: '02',
    title: 'Modern Industrial Facilities',
    copy: 'Bright, climate-controlled halls for sorting, hulling, calibrating and packing, with full lot traceability at every stage.',
    image: '/images/facility.jpg',
    alt: 'Bright modern warehouse interior with organised pallet racking',
  },
  {
    number: '03',
    title: 'Cargo Ships & Freight',
    copy: 'Weekly departures from Mediterranean and Gulf ports. FCL, LCL and reefer capacity, with live tracking on every booking.',
    image: '/images/cargo-ship.jpg',
    alt: 'Container cargo ship sailing on calm blue water under a clear sky',
  },
  {
    number: '04',
    title: 'International Trade',
    copy: 'Contracts, letters of credit, phytosanitary certificates and customs clearance — prepared, checked and handled end to end.',
    image: '/images/containers.jpg',
    alt: 'Rows of shipping containers under a bright blue and white sky',
  },
]

export default function Trade() {
  return (
    <section className="section section--cream" id="trade">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">Export &amp; Import</p>
          <h2 className="h2">From the field to the port, without compromise.</h2>
          <p className="lede">
            One partner for sourcing, processing and delivery — including the
            freight, the documents and the deadlines that make trade work.
          </p>
        </div>

        <div className="trade__grid">
          {services.map((service) => (
            <article className="trade-card" key={service.number}>
              <div className="media trade-card__media img-lift">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                />
              </div>
              <div className="trade-card__body">
                <span className="trade-card__num">{service.number}</span>
                <h3 className="h3">{service.title}</h3>
                <p>{service.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const products = [
  {
    name: 'Pistachios',
    origin: 'Rafsanjan, Iran',
    image: '/images/pistachios.jpg',
    alt: 'Fresh pistachios in their shells on a bright white surface',
  },
  {
    name: 'Medjool Dates',
    origin: 'Jordan Valley',
    image: '/images/dates.jpg',
    alt: 'Medjool dates arranged in a glass bowl on a light background',
  },
  {
    name: 'Citrus',
    origin: 'Valencia, Spain',
    image: '/images/citrus.jpg',
    alt: 'Ripe oranges with green leaves in soft natural light',
  },
  {
    name: 'Wheat & Cereals',
    origin: 'Danube Basin',
    image: '/images/wheat-close.jpg',
    alt: 'Golden wheat ears close up in warm sunlight',
  },
]

const also = [
  'Saffron',
  'Dried figs',
  'Raisins',
  'Pulses',
  'Honey',
  'Walnuts',
  'Almonds',
  'Sunflower oil',
]

export default function Products() {
  return (
    <section className="section" id="products">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">Our commodities</p>
          <h2 className="h2">Harvested at peak, delivered at its best.</h2>
          <p className="lede">
            A focused range of products we know intimately — each with a named
            origin, a grade and a season we can plan around.
          </p>
        </div>

        <div className="products__grid">
          {products.map((product) => (
            <article className="product" key={product.name}>
              <div className="media product__media img-lift">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                />
              </div>
              <h3 className="product__name">{product.name}</h3>
              <p className="product__origin">{product.origin}</p>
            </article>
          ))}
        </div>

        <div className="products__index">
          {also.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

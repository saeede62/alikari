import { useState } from 'react'
import { useI18n } from '../i18n/index.jsx'
import Modal from './Modal.jsx'
import { ArrowRightIcon } from './icons.jsx'

const photos = [
  'wheat-field.jpg',
  'apples.jpg',
  'pistachios.jpg',
  'rice-bowl.jpg',
  'factory-pipes.jpg',
  'white-stones.jpg',
  'oil-rig.jpg',
  'paraffin-blocks.jpg',
  'gas-cylinders.jpg',
]

export default function Products() {
  const { t } = useI18n()
  const [active, setActive] = useState(null)

  const isAll = active === 'all'
  const current = typeof active === 'number' ? t.products.items[active] : null

  const close = () => setActive(null)

  return (
    <section className="products" id="products">
      <div className="wrap">
        <p className="eyebrow eyebrow--center">{t.products.eyebrow}</p>

        <div className="products__head">
          <h2 className="h2">{t.products.title}</h2>
          <button className="btn btn--ghost" type="button" onClick={() => setActive('all')}>
            {t.products.viewAll}
            <ArrowRightIcon size={16} />
          </button>
        </div>

        <div className="products__grid">
          {t.products.items.map((item, i) => (
            <article className="product-card" id={`product-${i}`} key={item.name}>
              <button
                className="product-card__button"
                type="button"
                onClick={() => setActive(i)}
                aria-haspopup="dialog"
              >
                <span className="product-card__media">
                  <img src={`/images/${photos[i]}`} alt={item.name} loading="lazy" />
                </span>
                <span className="product-card__foot">
                  <span className="product-card__name">{item.name}</span>
                  <span className="product-card__arrow" aria-hidden="true">
                    <ArrowRightIcon size={15} />
                  </span>
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>

      <Modal
        open={active !== null}
        onClose={close}
        label={isAll ? t.products.title : current?.name || t.products.title}
        closeLabel={t.misc.close}
        className="modal__panel--product"
      >
        {isAll ? (
          <div className="product-index">
            <p className="eyebrow eyebrow--plain">{t.misc.allProducts}</p>
            <h3 className="h2">{t.products.title}</h3>
            <ul className="product-index__list">
              {t.products.items.map((item, i) => (
                <li key={item.name}>
                  <button type="button" onClick={() => setActive(i)}>
                    <img src={`/images/${photos[i]}`} alt="" loading="lazy" />
                    <span>{item.name}</span>
                    <ArrowRightIcon size={15} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          current && (
            <div className="product-detail">
              <div className="product-detail__media">
                <img src={`/images/${photos[active]}`} alt={current.name} />
              </div>
              <div className="product-detail__body">
                <p className="eyebrow eyebrow--plain">{t.products.detail}</p>
                <h3 className="h2">{current.name}</h3>
                <a className="btn btn--gold" href="#contact" onClick={close}>
                  {t.contact.cta}
                  <ArrowRightIcon size={16} />
                </a>
              </div>
            </div>
          )
        )}
      </Modal>
    </section>
  )
}

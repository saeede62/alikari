import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/index.jsx'
import { ArrowRightIcon } from './icons.jsx'

const photos = [
  '/images/port-ship.jpg',
  '/images/warehouse.jpg',
  '/images/air-cargo.jpg',
]

export default function Hero() {
  const { t } = useI18n()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = t.hero.slides.length

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % total), 7000)
    return () => window.clearTimeout(timer)
  }, [index, paused, total])

  const go = (step) => setIndex((i) => (i + step + total) % total)
  const slide = t.hero.slides[index % total]

  return (
    <section
      className="hero"
      id="top"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero__slides" aria-hidden="true">
        {photos.map((photo, i) => (
          <img
            key={photo}
            src={photo}
            alt=""
            className={i === index % total ? 'is-active' : ''}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        ))}
      </div>

      <div className="hero__map" aria-hidden="true" />
      <div className="hero__veil" aria-hidden="true" />

      <div className="wrap hero__content">
        <p className="hero__eyebrow">
          <span aria-hidden="true" />
          {t.hero.eyebrow}
          <span aria-hidden="true" />
        </p>

        <h1 className="hero__title" key={`title-${index}-${slide.title}`}>
          {slide.title}
        </h1>
        <p className="hero__text">{slide.text}</p>

        <div className="hero__actions">
          <a className="btn btn--gold" href="#trade-export">
            {t.hero.export}
            <ArrowRightIcon size={16} />
          </a>
          <a className="btn btn--outline" href="#trade-import">
            {t.hero.import}
            <ArrowRightIcon size={16} />
          </a>
        </div>
      </div>

      <div className="wrap hero__controls">
        <div className="hero__nav">
          <div className="hero__count">
            {t.hero.slides.map((item, i) => (
              <button
                key={item.title}
                type="button"
                className={i === index % total ? 'is-active' : undefined}
                aria-label={`${t.hero.slide} ${i + 1}`}
                aria-current={i === index % total ? 'true' : undefined}
                onClick={() => setIndex(i)}
              >
                {String(i + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
          <div className="hero__progress" aria-hidden="true">
            <span key={`${index}-${paused}`} className={paused ? 'is-paused' : undefined} />
          </div>
        </div>

        <div className="hero__arrows">
          <button type="button" aria-label={t.hero.prev} onClick={() => go(-1)}>
            <ArrowRightIcon size={18} className="flip" />
          </button>
          <button type="button" aria-label={t.hero.next} onClick={() => go(1)}>
            <ArrowRightIcon size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}

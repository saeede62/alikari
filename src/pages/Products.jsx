import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { categories, categoryOfProduct, products } from '../data/catalog'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import { ArrowRight, Close, Search } from '../components/icons'

export default function Products() {
  const { t } = useI18n()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState('all')

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return products.filter((product) => {
      if (active !== 'all' && product.category !== active) return false
      if (!needle) return true
      const category = categoryOfProduct(product)
      const specs = t(`catalog.products.${product.id}.specs`) || []
      const haystack = [
        t(`catalog.products.${product.id}.name`),
        t(`catalog.products.${product.id}.desc`),
        t(`catalog.products.${product.id}.packing`),
        t(`catalog.categories.${category.slug}.name`),
        ...specs.map((spec) => spec.v),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(needle)
    })
  }, [query, active, t])

  return (
    <>
      <PageHero
        eyebrow={t('productsPage.eyebrow')}
        title={t('productsPage.title')}
        lead={t('productsPage.lead')}
        image="/images/cat-nuts.jpg"
        compact
        breadcrumb={[{ label: t('nav.products') }]}
      />

      <section className="sticky top-[74px] z-30 border-b border-charcoal/10 bg-ivory/95 backdrop-blur-xl xl:top-[86px]">
        <div className="shell flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative flex w-full items-center lg:max-w-md">
            <span className="sr-only">{t('common.search')}</span>
            <Search className="pointer-events-none absolute start-0 h-4 w-4 text-charcoal/35" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('productsPage.searchPlaceholder')}
              className="w-full border-0 border-b border-charcoal/20 bg-transparent py-2.5 pe-8 ps-7 text-[15px] text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-copper"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('productsPage.clear')}
                className="absolute end-0 p-1 text-charcoal/40 hover:text-copper"
              >
                <Close className="h-4 w-4" />
              </button>
            )}
          </label>

          <div className="hide-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 lg:mx-0 lg:px-0">
            <button
              type="button"
              onClick={() => setActive('all')}
              className={`shrink-0 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                active === 'all'
                  ? 'border-charcoal bg-charcoal text-ivory'
                  : 'border-charcoal/20 text-charcoal/60 hover:border-copper hover:text-copper'
              }`}
            >
              {t('common.all')}
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => setActive(category.slug)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active === category.slug
                    ? 'border-charcoal bg-charcoal text-ivory'
                    : 'border-charcoal/20 text-charcoal/60 hover:border-copper hover:text-copper'
                }`}
              >
                {t(`catalog.categories.${category.slug}.name`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 md:py-20">
        <div className="shell">
          <p className="text-[11px] uppercase tracking-[0.22em] text-charcoal/40">
            {filtered.length} {filtered.length === 1 ? t('productsPage.resultsOne') : t('productsPage.resultsMany')}
          </p>

          {filtered.length === 0 ? (
            <div className="mt-10 border border-dashed border-charcoal/20 p-14 text-center">
              <h3 className="font-display text-2xl text-charcoal">{t('productsPage.noResults')}</h3>
              <p className="mx-auto mt-3 max-w-md text-[14px] text-charcoal/55">{t('productsPage.noResultsHint')}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setActive('all')
                }}
                className="btn-ghost mt-6"
              >
                {t('productsPage.clear')}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product, index) => (
                <Reveal key={product.id} delay={(index % 3) * 70}>
                  <ProductCard product={product} category={categoryOfProduct(product)} />
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-charcoal/10 pt-10 md:flex-row md:items-center">
            <div>
              <h3 className="font-display text-[1.8rem] text-charcoal">{t('exportPage.ctaTitle')}</h3>
              <p className="mt-2 max-w-xl text-[14px] text-charcoal/55">{t('exportPage.ctaText')}</p>
            </div>
            <Link to="/contact" className="btn-copper shrink-0">
              {t('cta.requestQuote')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

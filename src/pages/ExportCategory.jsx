import { Link, Navigate, useParams } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { categories, categoryBySlug, productsByCategory } from '../data/catalog'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import InquiryForm from '../components/InquiryForm'
import { ArrowRight, Check } from '../components/icons'

export default function ExportCategory() {
  const { slug } = useParams()
  const { t } = useI18n()
  const category = categoryBySlug(slug)

  if (!category) return <Navigate to="/export" replace />

  const key = `catalog.categories.${category.slug}`
  const items = productsByCategory(category.slug)
  const related = categories.filter((c) => c.slug !== category.slug).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={t(`${key}.tagline`)}
        title={t(`${key}.name`)}
        lead={t(`${key}.tagline`)}
        image={category.image}
        compact
        breadcrumb={[
          { label: t('nav.export'), to: '/export' },
          { label: t(`${key}.name`) },
        ]}
      />

      <section className="bg-ivory py-16 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">
              <span className="eyebrow-line" />
              {t('productsPage.eyebrow')}
            </span>
            <p className="mt-6 max-w-xl text-[1.12rem] leading-relaxed text-charcoal/70">{t(`${key}.intro`)}</p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <div className="border border-charcoal/10 bg-white/50 p-7">
              <h3 className="text-[10px] uppercase tracking-[0.28em] text-copper">{t('exportPage.standardsTitle')}</h3>
              <ul className="mt-5 space-y-3">
                {t(`${key}.highlights`).map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] text-charcoal/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-beige/40 py-16 md:py-20">
        <div className="shell">
          <SectionHeading eyebrow={t('productsPage.eyebrow')} title={t(`${key}.name`)} />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((product, index) => (
              <Reveal key={product.id} delay={index * 90}>
                <ProductCard product={product} category={category} showCategory={false} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <h2 className="text-[clamp(1.7rem,3vw,2.4rem)] font-medium text-charcoal">
              {t('catalog.specLabels.packing')}
            </h2>
            <div className="mt-7 divide-y divide-charcoal/10 border-y border-charcoal/10">
              {items.map((product) => (
                <div key={product.id} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[15px] text-charcoal">{t(`catalog.products.${product.id}.name`)}</p>
                  <p className="text-[13px] text-charcoal/55">{t(`catalog.products.${product.id}.packing`)}</p>
                </div>
              ))}
            </div>
            <Link to="/products" className="btn-ghost mt-8">
              {t('cta.allProducts')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <InquiryForm defaultProduct={t(`${key}.name`)} context={t(`${key}.name`)} />
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-20">
        <div className="shell">
          <SectionHeading tone="dark" eyebrow={t('home.catalog.eyebrow')} title={t('home.catalog.title')} />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <Link
                  to={`/export/${item.slug}`}
                  className="group relative flex h-[220px] flex-col justify-end overflow-hidden bg-charcoal-800 p-6"
                >
                  <img
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-45 transition-all duration-700 group-hover:scale-105 group-hover:opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
                  <h3 className="relative font-display text-[1.4rem] text-ivory">
                    {t(`catalog.categories.${item.slug}.name`)}
                  </h3>
                  <p className="relative mt-1 text-[12.5px] text-ivory/55">
                    {t(`catalog.categories.${item.slug}.tagline`)}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { categories } from '../data/catalog'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CategoryCard from '../components/CategoryCard'
import Reveal from '../components/Reveal'
import InquiryForm from '../components/InquiryForm'
import { ArrowRight, Check } from '../components/icons'

export default function Export() {
  const { t } = useI18n()

  return (
    <>
      <PageHero
        eyebrow={t('exportPage.eyebrow')}
        title={t('exportPage.title')}
        lead={t('exportPage.lead')}
        image="/images/cat-agricultural.jpg"
        breadcrumb={[{ label: t('nav.export') }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to="/products" className="btn-copper">
            {t('cta.browseProducts')}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
          <Link to="/contact" className="btn-ghost-light">
            {t('cta.requestQuote')}
          </Link>
        </div>
      </PageHero>

      <section className="bg-ivory py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-[1.1rem] leading-relaxed text-charcoal/75">{t('exportPage.intro')}</p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5">
            <div className="border border-charcoal/10 bg-white/50 p-7">
              <h3 className="text-[10px] uppercase tracking-[0.28em] text-copper">
                {t('exportPage.standardsTitle')}
              </h3>
              <ul className="mt-5 space-y-3">
                {t('exportPage.standards').map((item) => (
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

      <section className="bg-ivory pb-20 md:pb-28">
        <div className="shell">
          <SectionHeading
            eyebrow={t('home.catalog.eyebrow')}
            title={t('home.catalog.title')}
            text={t('home.catalog.text')}
          />
          <div className="mt-12 grid auto-rows-[minmax(240px,auto)] grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
            {categories.map((category, index) => (
              <Reveal
                key={category.slug}
                delay={(index % 4) * 80}
                className={
                  category.layout === 'large'
                    ? 'md:col-span-2 md:row-span-2'
                    : category.layout === 'wide'
                      ? 'md:col-span-2'
                      : category.layout === 'tall'
                        ? 'md:row-span-2'
                        : ''
                }
              >
                <div className="h-full">
                  <CategoryCard category={category} index={index} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-ivory md:py-24">
        <div className="shell">
          <SectionHeading tone="dark" eyebrow={t('exportPage.processTitle')} title={t('exportPage.processTitle')} />
          <div className="mt-12 grid gap-px bg-ivory/10 md:grid-cols-2 lg:grid-cols-4">
            {t('exportPage.process').map((step, index) => (
              <Reveal key={step.title} delay={index * 80}>
                <div className="h-full bg-charcoal p-7">
                  <span className="font-display text-3xl text-copper/50">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 font-display text-[1.4rem] text-ivory">{step.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-ivory/50">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-champagne/40 py-20 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              {t('exportPage.ctaTitle')}
            </span>
            <h2 className="mt-5 max-w-lg text-[clamp(1.9rem,3.6vw,3rem)] font-medium text-charcoal">
              {t('exportPage.ctaTitle')}
            </h2>
            <p className="mt-5 max-w-lg text-[1.02rem] leading-relaxed text-charcoal/60">{t('exportPage.ctaText')}</p>
          </Reveal>
          <Reveal delay={120}>
            <InquiryForm context={t('exportPage.eyebrow')} />
          </Reveal>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { importSlugs } from '../data/catalog'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import InquiryForm from '../components/InquiryForm'
import { ArrowUpRight } from '../components/icons'

export default function Import() {
  const { t } = useI18n()

  return (
    <>
      <PageHero
        eyebrow={t('importPage.eyebrow')}
        title={t('importPage.title')}
        lead={t('importPage.lead')}
        image="/images/realm-import.jpg"
        breadcrumb={[{ label: t('nav.import') }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to="/import/import-requests" className="btn-copper">
            {t('cta.requestQuote')}
          </Link>
          <Link to="/contact" className="btn-ghost-light">
            {t('cta.contactDesk')}
          </Link>
        </div>
      </PageHero>

      <section className="bg-ivory py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <p className="max-w-3xl text-[1.1rem] leading-relaxed text-charcoal/70">{t('importPage.intro')}</p>
          </Reveal>

          <div className="mt-12">
            <SectionHeading eyebrow={t('importPage.offeringsTitle')} title={t('importPage.offeringsTitle')} />
            <div className="mt-10 grid gap-px bg-charcoal/10 md:grid-cols-2 lg:grid-cols-3">
              {importSlugs.map((slug, index) => (
                <Reveal key={slug} delay={index * 70}>
                  <Link
                    to={`/import/${slug}`}
                    className="group flex h-full flex-col justify-between gap-8 bg-ivory p-7 transition-colors duration-500 hover:bg-champagne/40"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-copper/70">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-charcoal/25 transition-colors group-hover:text-copper" />
                    </div>
                    <div>
                      <h3 className="font-display text-[1.45rem] leading-tight text-charcoal">
                        {t(`importPage.offerings.${index}.title`)}
                      </h3>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-charcoal/60">
                        {t(`importPage.offerings.${index}.text`)}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
              <Reveal delay={350}>
                <div className="flex h-full flex-col justify-center gap-3 bg-charcoal p-7 text-ivory">
                  <p className="font-display text-[1.35rem] leading-tight">{t('importPage.ctaTitle')}</p>
                  <p className="text-[13px] leading-relaxed text-ivory/55">{t('importPage.ctaText')}</p>
                  <Link
                    to="/contact"
                    className="mt-2 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-copper-light hover:text-ivory"
                  >
                    {t('cta.contactDesk')}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-ivory md:py-24">
        <div className="shell">
          <SectionHeading tone="dark" eyebrow={t('importPage.processTitle')} title={t('importPage.processTitle')} />
          <div className="mt-12 grid gap-px bg-ivory/10 md:grid-cols-2 lg:grid-cols-4">
            {t('importPage.process').map((step, index) => (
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
            <h2 className="max-w-lg text-[clamp(1.9rem,3.6vw,3rem)] font-medium text-charcoal">
              {t('importPage.ctaTitle')}
            </h2>
            <p className="mt-5 max-w-lg text-[1.02rem] leading-relaxed text-charcoal/60">{t('importPage.ctaText')}</p>
          </Reveal>
          <Reveal delay={120}>
            <InquiryForm context={t('importPage.eyebrow')} />
          </Reveal>
        </div>
      </section>
    </>
  )
}

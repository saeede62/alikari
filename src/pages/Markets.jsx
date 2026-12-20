import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import TradeGlobe from '../components/TradeGlobe'
import { ArrowRight } from '../components/icons'

export default function Markets() {
  const { t } = useI18n()
  const regions = t('marketsPage.regions')
  const stats = t('marketsPage.stats')

  return (
    <>
      <PageHero
        eyebrow={t('marketsPage.eyebrow')}
        title={t('marketsPage.title')}
        lead={t('marketsPage.lead')}
        image="/images/realm-import.jpg"
        breadcrumb={[{ label: t('nav.markets') }]}
      />

      <section className="border-b border-charcoal/10 bg-ivory">
        <div className="shell grid grid-cols-2 gap-px bg-charcoal/10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-ivory px-6 py-8 text-center">
              <p className="font-display text-[2.2rem] leading-none text-charcoal">{stat.value}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-charcoal/45">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className="shell">
          <SectionHeading eyebrow={t('marketsPage.eyebrow')} title={t('marketsPage.regionsTitle')} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {regions.map((region, index) => (
              <Reveal key={region.name} delay={(index % 2) * 90}>
                <article className="flex h-full flex-col justify-between border border-charcoal/10 bg-white/50 p-8">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-[1.7rem] leading-tight text-charcoal">{region.name}</h3>
                      <span className="text-[10px] uppercase tracking-[0.24em] text-copper">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-3 text-[14px] leading-relaxed text-charcoal/60">{region.note}</p>
                  </div>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {region.countries.map((country) => (
                      <li
                        key={country}
                        className="border border-charcoal/15 px-3 py-1.5 text-[12px] text-charcoal/65"
                      >
                        {country}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-charcoal py-20 text-ivory md:py-24">
        <div className="pointer-events-none absolute -end-20 top-1/2 hidden h-[520px] w-[640px] -translate-y-1/2 opacity-20 lg:block">
          <TradeGlobe className="h-full w-full" />
        </div>
        <div className="shell relative grid gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow text-copper-light">
              <span className="eyebrow-line" />
              {t('marketsPage.logisticsTitle')}
            </span>
            <h2 className="mt-5 max-w-lg text-[clamp(1.9rem,3.6vw,3rem)] font-medium text-ivory">
              {t('marketsPage.logisticsTitle')}
            </h2>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ivory/60">
              {t('marketsPage.logisticsText')}
            </p>
            <Link to="/contact" className="btn-copper mt-8">
              {t('marketsPage.ctaTitle')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Reveal>
          <Reveal delay={120} className="flex items-center">
            <div className="w-full border border-ivory/10 bg-ivory/[0.03] p-8">
              <p className="text-[10px] uppercase tracking-[0.3em] text-copper-light/80">
                {t('marketsPage.ctaTitle')}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ivory/60">{t('marketsPage.ctaText')}</p>
              <div className="mt-6 h-px w-full bg-ivory/10" />
              <div className="mt-6 grid grid-cols-2 gap-4">
                {regions.map((region) => (
                  <div key={region.name}>
                    <p className="text-[12px] text-ivory/70">{region.name}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-ivory/35">
                      {region.countries.length} {t('common.results').toLowerCase()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-beige py-20">
        <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <h2 className="max-w-2xl text-[clamp(2rem,4vw,3.2rem)] font-medium text-charcoal">
              {t('marketsPage.ctaTitle')}
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-charcoal/60">{t('marketsPage.ctaText')}</p>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/contact" className="btn-copper">
              {t('cta.getInTouch')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}

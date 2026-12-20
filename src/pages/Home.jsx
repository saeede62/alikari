import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { categories } from '../data/catalog'
import Hero from '../components/Hero'
import CategoryCard from '../components/CategoryCard'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import TradeGlobe from '../components/TradeGlobe'
import { ArrowRight, ArrowUpRight, Check, Container, Factory, Shield } from '../components/icons'

function GatewayPanel({ to, image, label, line, text, align }) {
  return (
    <Link
      to={to}
      className="group relative flex min-h-[300px] flex-1 overflow-hidden bg-charcoal transition-[flex-grow] duration-700 ease-silk md:min-h-[340px] md:hover:flex-[1.35]"
    >
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-[1400ms] ease-silk group-hover:scale-[1.05] group-hover:opacity-85"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/20" />
      <div className="absolute inset-0 border border-champagne/15" />

      <div className="relative z-10 flex w-full flex-col justify-end p-7 md:p-9">
        <h3 className="font-display text-[2rem] leading-none text-ivory md:text-[2.5rem]">{line}</h3>
        <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-ivory/60">{text}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-ivory/80 transition-colors group-hover:text-copper-light">
          {label}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  )
}

export default function Home() {
  const { t } = useI18n()
  const stats = t('home.stats')
  const services = t('servicesPage.items')
  const regions = t('marketsPage.regions')

  return (
    <>
      <Hero />

      {/* The trade bifurcation */}
      <section id="gateway" className="relative z-10 -mt-16 md:-mt-24">
        <div className="shell">
          <div className="flex flex-col gap-3 md:flex-row">
            <GatewayPanel
              to="/export"
              image="/images/realm-export.jpg"
              label={t('home.hero.exportLabel')}
              line={t('home.pillars.exportTitle')}
              text={t('home.pillars.exportText')}
            />
            <GatewayPanel
              to="/import"
              image="/images/realm-import.jpg"
              label={t('home.hero.importLabel')}
              line={t('home.pillars.importTitle')}
              text={t('home.pillars.importText')}
            />
            <GatewayPanel
              to="/services"
              image="/images/facility.jpg"
              label={t('nav.services')}
              line={t('home.pillars.tradeTitle')}
              text={t('home.pillars.tradeText')}
            />
          </div>
        </div>
      </section>

      {/* Route marquee */}
      <div className="mt-20 overflow-hidden border-y border-charcoal/10 py-4">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap px-6 text-[11px] uppercase tracking-[0.3em] text-charcoal/40">
          {[...regions, ...regions].map((region, index) => (
            <span key={`${region.name}-${index}`} className="flex items-center gap-10">
              {region.name}
              <span className="h-1 w-1 rounded-full bg-copper/60" />
            </span>
          ))}
        </div>
      </div>

      {/* Product matrix */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="shell">
          <SectionHeading
            eyebrow={t('home.catalog.eyebrow')}
            title={t('home.catalog.title')}
            text={t('home.catalog.text')}
            action={
              <Link to="/products" className="btn-ghost">
                {t('home.catalog.link')}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            }
          />

          <div className="mt-12 grid auto-rows-[minmax(240px,auto)] grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
            {categories.map((category, index) => (
              <Reveal key={category.slug} delay={(index % 4) * 90} className={category.layout === 'large' ? 'md:col-span-2 md:row-span-2' : category.layout === 'wide' ? 'md:col-span-2' : category.layout === 'tall' ? 'md:row-span-2' : ''}>
                <div className="h-full">
                  <CategoryCard category={category} index={index} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Company */}
      <section className="relative overflow-hidden bg-champagne/50 py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img src="/images/facility.jpg" alt="" aria-hidden="true" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/45 to-transparent" />
            </div>
            <div className="absolute -bottom-6 end-6 bg-charcoal px-7 py-6 text-ivory shadow-xl md:-end-8">
              <p className="font-display text-3xl text-copper-light">16</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-ivory/55">
                {stats[2]?.label}
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="eyebrow-line" />
                {t('home.about.eyebrow')}
              </span>
              <h2 className="mt-5 max-w-xl text-[clamp(2rem,3.6vw,3.1rem)] font-medium text-charcoal">
                {t('home.about.title')}
              </h2>
              <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-charcoal/65">{t('home.about.text')}</p>
            </Reveal>

            <Reveal delay={120}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {t('home.about.points').map((point, index) => (
                  <li key={point} className="flex items-start gap-3 text-[14px] text-charcoal/75">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-copper/15 text-copper">
                      {[<Shield key="s" className="h-3 w-3" />, <Factory key="f" className="h-3 w-3" />, <Container key="c" className="h-3 w-3" />, <Check key="k" className="h-3 w-3" />][index % 4]}
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-9 grid grid-cols-2 gap-6 border-t border-charcoal/15 pt-7 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-[1.9rem] leading-none text-charcoal">{stat.value}</p>
                    <p className="mt-2 text-[10px] uppercase leading-snug tracking-[0.18em] text-charcoal/45">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={260}>
              <Link to="/about" className="btn-dark mt-9">
                {t('home.about.cta')}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-charcoal py-20 text-ivory md:py-28">
        <div className="shell">
          <SectionHeading
            tone="dark"
            eyebrow={t('home.services.eyebrow')}
            title={t('home.services.title')}
            text={t('home.services.text')}
            action={
              <Link to="/services" className="btn-ghost-light">
                {t('home.services.cta')}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            }
          />

          <div className="mt-12 grid gap-px overflow-hidden border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={(index % 3) * 80}>
                <Link
                  to="/services"
                  className="group flex h-full flex-col justify-between gap-8 bg-charcoal p-7 transition-colors duration-500 hover:bg-charcoal-800 md:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-copper/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ivory/25 transition-all duration-500 group-hover:text-copper-light" />
                  </div>
                  <div>
                    <h3 className="font-display text-[1.4rem] leading-tight text-ivory">{service.title}</h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-ivory/50">{service.text}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Import teaser */}
      <section className="relative overflow-hidden bg-charcoal">
        <img
          src="/images/realm-import.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/30 rtl:bg-gradient-to-l" />
        <div className="shell relative grid gap-10 py-20 md:py-28 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow text-copper-light">
              <span className="eyebrow-line" />
              {t('home.import.eyebrow')}
            </span>
            <h2 className="mt-5 max-w-lg text-[clamp(2rem,3.6vw,3.1rem)] font-medium text-ivory">
              {t('home.import.title')}
            </h2>
            <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-ivory/60">{t('home.import.text')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/import" className="btn-copper">
                {t('home.import.cta')}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link to="/import/import-requests" className="btn-ghost-light">
                {t('cta.requestQuote')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Markets */}
      <section className="relative overflow-hidden bg-ivory py-20 md:py-28">
        <div className="pointer-events-none absolute -start-32 top-1/2 hidden h-[560px] w-[680px] -translate-y-1/2 opacity-[0.1] lg:block">
          <TradeGlobe className="h-full w-full" />
        </div>
        <div className="shell relative">
          <SectionHeading
            eyebrow={t('home.markets.eyebrow')}
            title={t('home.markets.title')}
            text={t('home.markets.text')}
            action={
              <Link to="/markets" className="btn-ghost">
                {t('home.markets.cta')}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            }
          />

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {regions.map((region, index) => (
              <Reveal key={region.name} delay={index * 80}>
                <Link
                  to="/markets"
                  className="group flex h-full flex-col justify-between border border-charcoal/10 bg-white/40 p-6 transition-all duration-500 hover:border-copper/40 hover:bg-white"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-copper">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-3 font-display text-[1.45rem] leading-tight text-charcoal">{region.name}</h3>
                    <p className="mt-3 text-[13px] leading-relaxed text-charcoal/55">{region.note}</p>
                  </div>
                  <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-charcoal/40">
                    {region.countries.length} {t('marketsPage.stats.0.label', '')}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-beige py-20 md:py-24">
        <div className="shell">
          <Reveal className="flex flex-col items-start justify-between gap-8 border-t border-charcoal/15 pt-12 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium text-charcoal">
                {t('home.finalCta.title')}
              </h2>
              <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-charcoal/60">
                {t('home.finalCta.text')}
              </p>
            </div>
            <Link to="/contact" className="btn-copper shrink-0">
              {t('home.finalCta.button')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}

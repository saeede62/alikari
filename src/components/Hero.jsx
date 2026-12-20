import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import TradeGlobe from './TradeGlobe'
import { ArrowRight, ChevronDown } from './icons'

export default function Hero() {
  const { t } = useI18n()

  return (
    <section className="relative flex min-h-[94vh] items-end overflow-hidden bg-charcoal">
      <img
        src="/images/hero-port.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full animate-slow-zoom object-cover object-center opacity-[0.78]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/35" />
      <div className="absolute inset-0 bg-gradient-to-e from-transparent via-transparent to-charcoal/70 rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 noise" />

      <div className="pointer-events-none absolute -end-16 top-24 hidden h-[420px] w-[520px] opacity-[0.22] lg:block">
        <div className="h-full w-full animate-spin-slow">
          <TradeGlobe className="h-full w-full" />
        </div>
      </div>

      <div className="shell relative z-10 w-full pb-24 pt-36 md:pb-32">
        <span
          className="eyebrow animate-fade-up text-copper-light"
          style={{ animationDelay: '120ms' }}
        >
          <span className="eyebrow-line" />
          {t('home.hero.kicker')}
        </span>

        <h1 className="mt-7 max-w-4xl text-[clamp(2.7rem,6.6vw,5.6rem)] font-medium leading-[0.98] text-ivory">
          <span className="block animate-fade-up" style={{ animationDelay: '220ms' }}>
            {t('home.hero.line1')}
          </span>
          <span
            className="mt-1 block animate-fade-up bg-gradient-to-r from-champagne via-copper-light to-copper bg-clip-text text-transparent"
            style={{ animationDelay: '340ms' }}
          >
            {t('home.hero.line2')}
          </span>
        </h1>

        <p
          className="mt-7 max-w-xl animate-fade-up text-[1.15rem] leading-relaxed text-ivory/70"
          style={{ animationDelay: '460ms' }}
        >
          {t('home.hero.subtitle')}
        </p>

        <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-3" style={{ animationDelay: '560ms' }}>
          <Link to="/export" className="btn-copper">
            {t('cta.exploreExport')}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
          <Link to="/import" className="btn-ghost-light">
            {t('cta.exploreImport')}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>

        <div
          className="mt-16 flex animate-fade-up items-center justify-between gap-6 border-t border-ivory/15 pt-6"
          style={{ animationDelay: '660ms' }}
        >
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            {t('home.stats')
              .slice(0, 3)
              .map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl text-ivory">{stat.value}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-ivory/45">{stat.label}</p>
                </div>
              ))}
          </div>
          <a
            href="#gateway"
            className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-ivory/50 transition-colors hover:text-copper-light sm:flex"
          >
            {t('home.hero.scroll')}
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}

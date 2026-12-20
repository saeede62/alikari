import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { ArrowRight, Check } from '../components/icons'

export default function About() {
  const { t } = useI18n()
  const stats = t('home.stats')

  return (
    <>
      <PageHero
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        lead={t('about.lead')}
        image="/images/facility.jpg"
        breadcrumb={[{ label: t('nav.about') }]}
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">
              <span className="eyebrow-line" />
              {t('about.storyTitle')}
            </span>
            <h2 className="mt-5 text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium text-charcoal">
              {t('about.title')}
            </h2>
            <div className="mt-7 space-y-5">
              {t('about.story').map((paragraph) => (
                <p key={paragraph} className="text-[1.02rem] leading-relaxed text-charcoal/65">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="relative h-full">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src="/images/sourcing.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
              </div>
              <div className="absolute bottom-6 start-6 end-6 border border-champagne/25 bg-charcoal/80 p-5 backdrop-blur">
                <p className="font-display text-[1.35rem] text-ivory">{t('footer.tagline')}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-ivory/45">
                  {t('brand.tagline')} · {new Date().getFullYear() - 16}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-champagne/40 py-20 md:py-24">
        <div className="shell">
          <SectionHeading eyebrow={t('about.eyebrow')} title={t('about.valuesTitle')} align="center" />
          <div className="mt-12 grid gap-px bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
            {t('about.values').map((value, index) => (
              <Reveal key={value.title} delay={index * 70}>
                <div className="flex h-full flex-col gap-4 bg-ivory p-7">
                  <span className="font-display text-2xl text-copper/60">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-[1.35rem] leading-tight text-charcoal">{value.title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-charcoal/60">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="shell">
          <SectionHeading eyebrow={t('about.approachTitle')} title={t('about.approachTitle')} />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {t('about.approach').map((step, index) => (
              <Reveal key={step.title} delay={index * 90}>
                <div className="relative border-t border-charcoal/15 pt-6">
                  <span className="absolute -top-[5px] start-0 h-2.5 w-2.5 rounded-full bg-copper" />
                  <p className="text-[10px] uppercase tracking-[0.28em] text-copper">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-3 font-display text-[1.5rem] text-charcoal">{step.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-charcoal/60">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-ivory md:py-28">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow text-copper-light">
              <span className="eyebrow-line" />
              {t('about.qualityTitle')}
            </span>
            <h2 className="mt-5 max-w-lg text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium text-ivory">
              {t('about.qualityTitle')}
            </h2>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ivory/60">{t('about.qualityText')}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {t('about.qualityPoints').map((point) => (
                <li key={point} className="flex items-start gap-3 text-[14px] text-ivory/70">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-copper-light" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-px bg-ivory/10">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-charcoal p-8">
                  <p className="font-display text-[2.4rem] leading-none text-copper-light">{stat.value}</p>
                  <p className="mt-3 text-[10px] uppercase leading-snug tracking-[0.2em] text-ivory/45">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-beige py-20">
        <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <h2 className="max-w-2xl text-[clamp(2rem,4vw,3.2rem)] font-medium text-charcoal">
              {t('about.ctaTitle')}
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-charcoal/60">{t('about.ctaText')}</p>
          </Reveal>
          <Reveal delay={120} className="flex shrink-0 gap-3">
            <Link to="/contact" className="btn-copper">
              {t('cta.startInquiry')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}

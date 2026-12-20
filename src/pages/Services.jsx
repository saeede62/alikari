import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { ArrowRight, Check } from '../components/icons'

const images = [
  '/images/realm-export.jpg',
  '/images/facility.jpg',
  '/images/cat-industrial.jpg',
  '/images/realm-import.jpg',
  '/images/cat-nuts.jpg',
  '/images/cat-agricultural.jpg',
  '/images/cat-petroleum.jpg',
]

export default function Services() {
  const { t } = useI18n()
  const items = t('servicesPage.items')

  return (
    <>
      <PageHero
        eyebrow={t('servicesPage.eyebrow')}
        title={t('servicesPage.title')}
        lead={t('servicesPage.lead')}
        image="/images/facility.jpg"
        compact
        breadcrumb={[{ label: t('nav.services') }]}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="shell">
          <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {items.map((service, index) => (
              <Reveal key={service.title}>
                <article className="grid gap-8 py-10 md:grid-cols-12 md:items-start md:py-12">
                  <div className="md:col-span-1">
                    <span className="font-display text-2xl text-copper/60">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="md:col-span-4">
                    <h2 className="font-display text-[1.7rem] leading-tight text-charcoal md:text-[2rem]">
                      {service.title}
                    </h2>
                    <div className="mt-5 hidden aspect-[4/3] overflow-hidden md:block">
                      <img
                        src={images[index % images.length]}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-[15px] leading-relaxed text-charcoal/65">{service.text}</p>
                  </div>
                  <div className="md:col-span-3">
                    <ul className="space-y-2.5">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-[13.5px] text-charcoal/60">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-ivory md:py-24">
        <div className="shell">
          <SectionHeading
            tone="dark"
            eyebrow={t('servicesPage.processTitle')}
            title={t('servicesPage.processTitle')}
          />
          <div className="mt-12 grid gap-px bg-ivory/10 md:grid-cols-2 lg:grid-cols-4">
            {t('servicesPage.process').map((step, index) => (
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

      <section className="bg-champagne/40 py-20">
        <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <h2 className="max-w-2xl text-[clamp(2rem,4vw,3.2rem)] font-medium text-charcoal">
              {t('servicesPage.ctaTitle')}
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-charcoal/60">{t('servicesPage.ctaText')}</p>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/contact" className="btn-copper">
              {t('cta.contactDesk')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}

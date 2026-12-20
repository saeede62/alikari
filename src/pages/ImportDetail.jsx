import { Link, Navigate, useParams } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { importSlugs } from '../data/catalog'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import InquiryForm from '../components/InquiryForm'
import { ArrowRight, Check } from '../components/icons'

export default function ImportDetail() {
  const { slug } = useParams()
  const { t } = useI18n()
  const index = importSlugs.indexOf(slug)

  if (index === -1) return <Navigate to="/import" replace />

  const key = `importPages.${slug}`
  const others = importSlugs.filter((item) => item !== slug)

  return (
    <>
      <PageHero
        eyebrow={t(`${key}.eyebrow`)}
        title={t(`${key}.title`)}
        lead={t(`${key}.lead`)}
        image="/images/realm-import.jpg"
        compact
        breadcrumb={[{ label: t('nav.import'), to: '/import' }, { label: t(`importPage.offerings.${index}.title`) }]}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="shell grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5">
              {t(`${key}.body`).map((paragraph) => (
                <p key={paragraph} className="text-[1.02rem] leading-relaxed text-charcoal/70">
                  {paragraph}
                </p>
              ))}
            </div>

            <ul className="mt-9 grid gap-3 sm:grid-cols-2">
              {t(`${key}.bullets`).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-t border-charcoal/10 pt-3 text-[14px] text-charcoal/75"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-copper">
                {t('cta.startInquiry')}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link to="/import" className="btn-ghost">
                {t('cta.backToImport')}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <InquiryForm
              tone="dark"
              className="bg-charcoal"
              context={t(`importPage.offerings.${index}.title`)}
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-beige/50 py-16">
        <div className="shell">
          <p className="text-[10px] uppercase tracking-[0.3em] text-copper">{t('importPage.offeringsTitle')}</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((item) => (
              <Link
                key={item}
                to={`/import/${item}`}
                className="group flex items-center justify-between gap-4 border border-charcoal/10 bg-white/50 p-5 transition-colors hover:border-copper/40 hover:bg-white"
              >
                <span className="text-[14px] text-charcoal/80">{t(`importPage.offerings.${importSlugs.indexOf(item)}.title`)}</span>
                <ArrowRight className="h-4 w-4 text-charcoal/25 transition-colors group-hover:text-copper rtl:rotate-180" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

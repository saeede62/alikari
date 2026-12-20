import { useI18n } from '../i18n/I18nProvider'
import { company, whatsappLink } from '../data/company'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import InquiryForm from '../components/InquiryForm'
import { Mail, MapPin, Phone, Whatsapp } from '../components/icons'

export default function Contact() {
  const { t } = useI18n()
  const channels = t('contactPage.channels')

  return (
    <>
      <PageHero
        eyebrow={t('contactPage.eyebrow')}
        title={t('contactPage.title')}
        lead={t('contactPage.lead')}
        image="/images/hero-port.jpg"
        compact
        breadcrumb={[{ label: t('nav.contact') }]}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <InquiryForm context={t('contactPage.eyebrow')} />
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <div className="border border-charcoal/10 bg-champagne/30 p-8">
                <h2 className="text-[10px] uppercase tracking-[0.28em] text-copper">{t('contactPage.officeTitle')}</h2>
                <div className="mt-5 flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                  <div>
                    <p className="font-display text-[1.4rem] leading-tight text-charcoal">{company.name}</p>
                    {t('contactPage.officeLines').map((line) => (
                      <p key={line} className="mt-1 text-[13.5px] text-charcoal/60">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-6 border border-charcoal/10 bg-white/50 p-8">
                <h2 className="text-[10px] uppercase tracking-[0.28em] text-copper">
                  {t('contactPage.channelsTitle')}
                </h2>
                <ul className="mt-5 space-y-4">
                  {channels.map((channel, index) => {
                    const href =
                      index === 0
                        ? `mailto:${company.exportEmail}`
                        : index === 1
                          ? `mailto:${company.importEmail}`
                          : index === 2
                            ? `tel:${company.phoneHref}`
                            : whatsappLink(t('cta.getInTouch'))
                    const Icon = [Mail, Mail, Phone, Whatsapp][index] || Mail
                    return (
                      <li key={channel.label}>
                        <a
                          href={href}
                          target={index === 3 ? '_blank' : undefined}
                          rel={index === 3 ? 'noreferrer noopener' : undefined}
                          className="group flex items-center justify-between gap-4 border-b border-charcoal/10 pb-3"
                        >
                          <span className="flex items-center gap-3">
                            <Icon className="h-4 w-4 text-copper/70" />
                            <span className="text-[12px] uppercase tracking-[0.14em] text-charcoal/45">
                              {channel.label}
                            </span>
                          </span>
                          <span
                            dir="ltr"
                            className="text-[14px] text-charcoal/80 transition-colors group-hover:text-copper"
                          >
                            {channel.value}
                          </span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
                <p className="mt-5 text-[12px] text-charcoal/45">{t('contactPage.mapNote')}</p>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-6 flex gap-2.5">
                {company.social.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 text-[10px] uppercase tracking-widest text-charcoal/60 transition-colors hover:border-copper hover:text-copper"
                  >
                    {item.short}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

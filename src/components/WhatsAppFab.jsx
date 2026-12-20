import { useI18n } from '../i18n/I18nProvider'
import { company, whatsappLink } from '../data/company'
import { Whatsapp } from './icons'

export default function WhatsAppFab() {
  const { t } = useI18n()
  const message = `${t('brand.name')} · ${t('cta.getInTouch')}`

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer noopener"
      className="group fixed bottom-6 start-6 z-40 inline-flex items-center gap-3 rounded-full bg-charcoal py-3 pe-4 ps-3 text-ivory shadow-[0_18px_40px_-16px_rgba(18,18,18,0.7)] transition-all duration-500 ease-silk hover:bg-copper"
      aria-label={`${t('cta.getInTouch')} — WhatsApp ${company.whatsapp}`}
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-copper/15 text-copper-light transition-colors group-hover:bg-ivory/15 group-hover:text-ivory">
        <span className="absolute inset-0 animate-ping rounded-full bg-copper/20" aria-hidden="true" />
        <Whatsapp className="relative h-[18px] w-[18px]" />
      </span>
      <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] sm:inline">
        {t('home.finalCta.secondary')}
      </span>
    </a>
  )
}

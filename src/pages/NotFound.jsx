import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { ArrowRight } from '../components/icons'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <section className="flex min-h-[80vh] items-center bg-charcoal pt-24 text-ivory">
      <div className="shell">
        <p className="eyebrow text-copper-light">
          <span className="eyebrow-line" />
          404
        </p>
        <h1 className="mt-6 max-w-2xl text-[clamp(2.4rem,5vw,4rem)] font-medium">
          {t('brand.name')} — {t('nav.home')}
        </h1>
        <p className="mt-5 max-w-lg text-[1.02rem] text-ivory/55">{t('productsPage.noResultsHint')}</p>
        <Link to="/" className="btn-copper mt-9">
          {t('nav.home')}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </Link>
      </div>
    </section>
  )
}

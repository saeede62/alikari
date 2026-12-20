import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import { ArrowUpRight } from './icons'

export default function ProductCard({ product, category, showCategory = true }) {
  const { t } = useI18n()
  const key = `catalog.products.${product.id}`

  return (
    <article className="group flex h-full flex-col border border-charcoal/10 bg-white/50 transition-all duration-500 ease-silk hover:-translate-y-1 hover:border-copper/40 hover:shadow-[0_28px_60px_-40px_rgba(18,18,18,0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-beige">
        <img
          src={category.image}
          alt={t(`${key}.name`)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-silk group-hover:scale-105"
        />
        {showCategory && (
          <span className="absolute start-3 top-3 bg-charcoal/85 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-ivory/85 backdrop-blur">
            {t(`catalog.categories.${category.slug}.name`)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[1.4rem] leading-tight text-charcoal">{t(`${key}.name`)}</h3>
        <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-charcoal/60">{t(`${key}.desc`)}</p>

        <dl className="mt-5 space-y-1.5 border-t border-charcoal/10 pt-4">
          {(t(`${key}.specs`) || []).map((spec) => (
            <div key={spec.l} className="flex items-baseline justify-between gap-4 text-[12.5px]">
              <dt className="shrink-0 uppercase tracking-[0.12em] text-charcoal/40">
                {t(`catalog.specLabels.${spec.l}`, spec.l)}
              </dt>
              <dd className="text-end text-charcoal/75">{spec.v}</dd>
            </div>
          ))}
        </dl>

        <Link
          to={`/export/${category.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-copper transition-colors hover:text-copper-dark"
        >
          {t('cta.inquire')}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  )
}

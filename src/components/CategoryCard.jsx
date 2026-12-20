import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import TiltCard from './TiltCard'
import { ArrowUpRight } from './icons'

const layoutClasses = {
  large: 'md:col-span-2 md:row-span-2',
  wide: 'md:col-span-2',
  tall: 'md:row-span-2',
  normal: '',
}

export default function CategoryCard({ category, index = 0 }) {
  const { t } = useI18n()
  const key = `catalog.categories.${category.slug}`

  return (
    <TiltCard className={`group relative ${layoutClasses[category.layout] || ''}`}>
      <Link
        to={`/export/${category.slug}`}
        className="relative flex h-full min-h-[240px] flex-col justify-end overflow-hidden bg-charcoal md:min-h-[260px]"
      >
        <img
          src={category.image}
          alt={t(`${key}.name`)}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-silk group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/5 transition-opacity duration-700 group-hover:opacity-90" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-copper/0 transition-all duration-700 group-hover:bg-copper/60" />

        <div className="relative z-10 flex items-end justify-between gap-4 p-6 md:p-7">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.26em] text-copper-light/80">
              {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-2 font-display text-[1.5rem] leading-tight text-ivory md:text-[1.75rem]">
              {t(`${key}.name`)}
            </h3>
            <p className="mt-1.5 text-[13px] text-ivory/55">{t(`${key}.tagline`)}</p>
          </div>
          <span className="mb-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-all duration-500 group-hover:border-copper group-hover:bg-copper group-hover:text-ivory">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </TiltCard>
  )
}

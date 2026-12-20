import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, lead, image, breadcrumb = [], children, compact = false }) {
  const { t } = useI18n()

  return (
    <section
      className={`relative flex items-end overflow-hidden bg-charcoal ${
        compact ? 'min-h-[46vh] pt-28' : 'min-h-[62vh] pt-32'
      } pb-14 md:min-h-[58vh] md:pb-20`}
    >
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          loading="eager"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/75 to-charcoal/45" />
      <div className="absolute inset-0 noise" />

      <div className="shell relative">
        {breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[11px] text-ivory/45">
            <Link to="/" className="hover:text-copper-light">
              {t('nav.home')}
            </Link>
            {breadcrumb.map((crumb) => (
              <span key={crumb.label} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-ivory/25">
                  /
                </span>
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-copper-light">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-ivory/70">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <Reveal>
          {eyebrow && (
            <span className="eyebrow text-copper-light">
              <span className="eyebrow-line" />
              {eyebrow}
            </span>
          )}
          <h1 className="mt-5 max-w-4xl text-[clamp(2.4rem,5.6vw,4.6rem)] font-medium text-ivory">{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-ivory/65">{lead}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  )
}

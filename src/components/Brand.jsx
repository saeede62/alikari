import { useI18n } from '../i18n/index.jsx'

export default function Brand({ light = false, onClick }) {
  const { t } = useI18n()

  return (
    <a
      className={`brand${light ? ' brand--light' : ''}`}
      href="#top"
      aria-label={t.brand.name}
      onClick={onClick}
    >
      <span className="brand__mark" aria-hidden="true">
        <span className="brand__monogram">A</span>
      </span>
      <span className="brand__text">
        <span className="brand__name">{t.brand.name}</span>
        <span className="brand__full">{t.brand.full}</span>
      </span>
    </a>
  )
}

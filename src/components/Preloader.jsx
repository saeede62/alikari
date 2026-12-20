import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'

export default function Preloader() {
  const { t } = useI18n()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.sessionStorage.getItem('alikari.intro') !== 'done'
  })
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!visible) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hold = reduce ? 250 : 1250
    const exit = setTimeout(() => setLeaving(true), hold)
    const done = setTimeout(() => {
      setVisible(false)
      window.sessionStorage.setItem('alikari.intro', 'done')
    }, hold + 600)
    return () => {
      clearTimeout(exit)
      clearTimeout(done)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal transition-opacity duration-500 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none" stroke="#B87333" strokeWidth="1">
        <circle
          cx="60"
          cy="60"
          r="46"
          strokeDasharray="290"
          strokeDashoffset="290"
          style={{ animation: 'drawLine 1.4s cubic-bezier(0.16,1,0.3,1) forwards' }}
        />
        <ellipse
          cx="60"
          cy="60"
          rx="46"
          ry="18"
          strokeOpacity="0.6"
          strokeDasharray="290"
          strokeDashoffset="290"
          style={{ animation: 'drawLine 1.6s 0.15s cubic-bezier(0.16,1,0.3,1) forwards' }}
        />
        <path
          d="M22 74C48 42 82 38 104 56"
          strokeWidth="1.6"
          strokeDasharray="140"
          strokeDashoffset="140"
          style={{ animation: 'drawLine 1.5s 0.25s cubic-bezier(0.16,1,0.3,1) forwards' }}
        />
      </svg>
      <p className="mt-6 font-display text-2xl tracking-[0.34em] text-ivory/90">ALIKARI</p>
      <p className="mt-2 text-[9px] uppercase tracking-[0.4em] text-copper-light/70">{t('brand.tagline')}</p>
    </div>
  )
}

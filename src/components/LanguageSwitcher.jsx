import { useEffect, useRef, useState } from 'react'
import { languages } from '../i18n/languages'
import { useI18n } from '../i18n/I18nProvider'
import { ChevronDown, Globe } from './icons'

export default function LanguageSwitcher({ tone = 'light', align = 'end', compact = false }) {
  const { locale, setLocale, language, t } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const isDark = tone === 'dark'

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('common.language')}
        className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
          isDark
            ? 'border-ivory/25 text-ivory/85 hover:border-copper-light hover:text-copper-light'
            : 'border-charcoal/20 text-charcoal/80 hover:border-copper hover:text-copper'
        }`}
      >
        <Globe className="h-[15px] w-[15px]" />
        {!compact && <span className="hidden sm:inline">{language.label}</span>}
        <span className="sm:hidden">{language.short}</span>
        <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t('common.language')}
          className={`absolute z-50 mt-2 w-52 overflow-hidden border border-champagne/25 bg-charcoal/95 backdrop-blur-xl ${
            align === 'end' ? 'end-0' : 'start-0'
          }`}
        >
          <p className="border-b border-ivory/10 px-4 py-2.5 text-[9px] uppercase tracking-[0.3em] text-ivory/40">
            {t('common.language')}
          </p>
          {languages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              role="option"
              aria-selected={lang.code === locale}
              onClick={() => {
                setLocale(lang.code)
                setOpen(false)
              }}
              className={`flex w-full items-center justify-between px-4 py-2.5 text-start text-[13px] transition-colors duration-200 ${
                lang.code === locale
                  ? 'bg-copper/15 text-copper-light'
                  : 'text-ivory/75 hover:bg-ivory/5 hover:text-ivory'
              }`}
            >
              <span>{lang.label}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-60">{lang.short}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

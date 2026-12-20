import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { languages, defaultLocale } from './languages'
import en from './locales/en'
import fa from './locales/fa'
import ar from './locales/ar'
import ru from './locales/ru'
import tr from './locales/tr'
import zh from './locales/zh'
import de from './locales/de'

const dictionaries = { en, fa, ar, ru, tr, zh, de }
const STORAGE_KEY = 'alikari.locale'

const I18nContext = createContext(null)

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)

/** Deep merge a locale over English so a missing translation never breaks the UI. */
function mergeWithFallback(base, override) {
  if (!isObject(base) || !isObject(override)) return override ?? base
  const out = { ...base }
  Object.keys(override).forEach((key) => {
    out[key] = mergeWithFallback(base[key], override[key])
  })
  return out
}

function readPath(source, path) {
  return path.split('.').reduce((acc, part) => (acc == null ? undefined : acc[part]), source)
}

function detectInitialLocale() {
  if (typeof window === 'undefined') return defaultLocale
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored && languages.some((l) => l.code === stored)) return stored
  const browser = (window.navigator.language || '').slice(0, 2).toLowerCase()
  const match = languages.find((l) => l.code === browser)
  return match ? match.code : defaultLocale
}

export function I18nProvider({ children }) {
  const [locale, setLocale] = useState(detectInitialLocale)

  const language = languages.find((l) => l.code === locale) || languages[0]

  useEffect(() => {
    const dict = mergeWithFallback(en, dictionaries[locale] || {})
    document.documentElement.lang = language.htmlLang
    document.documentElement.dir = language.dir
    document.title = dict.meta?.title || en.meta.title
    const description = document.querySelector('meta[name="description"]')
    if (description && dict.meta?.description) description.setAttribute('content', dict.meta.description)
    window.localStorage.setItem(STORAGE_KEY, locale)
  }, [locale, language])

  const dict = useMemo(() => mergeWithFallback(en, dictionaries[locale] || {}), [locale])

  const t = useCallback(
    (path, fallback) => {
      const value = readPath(dict, path)
      if (value === undefined || value === null || value === '') {
        const fromEnglish = readPath(en, path)
        return fromEnglish === undefined ? (fallback ?? path) : fromEnglish
      }
      return value
    },
    [dict],
  )

  const value = useMemo(
    () => ({ locale, setLocale, language, dir: language.dir, isRtl: language.dir === 'rtl', t, dict }),
    [locale, language, t, dict],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}

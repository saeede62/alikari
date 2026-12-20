import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import en from './locales/en.js'
import fa from './locales/fa.js'
import ar from './locales/ar.js'
import de from './locales/de.js'
import ru from './locales/ru.js'
import zh from './locales/zh.js'
import tr from './locales/tr.js'

export const locales = { en, fa, ar, de, ru, zh, tr }
export const localeOrder = ['en', 'fa', 'ar', 'de', 'ru', 'zh', 'tr']

const STORAGE_KEY = 'alikari-lang'
const I18nContext = createContext({ lang: 'en', setLang: () => {}, t: en })

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved && locales[saved] ? saved : 'en'
  })

  useEffect(() => {
    const dict = locales[lang] || en
    document.documentElement.lang = lang
    document.documentElement.dir = dict.dir
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* private mode — the language still applies for this session */
    }
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, t: locales[lang] || en, locales, localeOrder }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}

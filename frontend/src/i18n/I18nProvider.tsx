import { type ReactNode, useEffect, useMemo, useState } from 'react'

import { readJSON, writeJSON } from '../lib/storage'
import type { Language } from '../types'
import { I18nContext } from './context'
import { STRINGS } from './strings'

const KEY = 'lankalex.lang'

function initialLanguage(): Language {
  const saved = readJSON<Language | null>(KEY, null)
  if (saved && saved in STRINGS) return saved
  const browser = navigator.language.slice(0, 2)
  return browser === 'si' || browser === 'ta' ? browser : 'en'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(initialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    writeJSON(KEY, lang)
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: STRINGS[lang] }), [lang])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

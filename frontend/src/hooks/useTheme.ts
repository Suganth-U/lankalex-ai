import { useCallback, useEffect, useState } from 'react'

import { readJSON, writeJSON } from '../lib/storage'

export type Theme = 'light' | 'dark'
const KEY = 'lankalex.theme'

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => readJSON<Theme | null>(KEY, null) ?? systemTheme())

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      writeJSON(KEY, next)
      return next
    })
  }, [])

  return { theme, toggle }
}

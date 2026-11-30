import { Menu, Moon, Sun } from 'lucide-react'

import type { Theme } from '../hooks/useTheme'
import { useI18n } from '../i18n/context'
import { LANGUAGES } from '../i18n/strings'

interface Props {
  title: string | null
  theme: Theme
  onToggleTheme: () => void
  onOpenMenu: () => void
}

export function Header({ title, theme, onToggleTheme, onOpenMenu }: Props) {
  const { lang, setLang, t } = useI18n()

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line px-4 sm:px-6">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label={t.openMenu}
        className="-ml-1.5 rounded-md p-1.5 text-ink-2 hover:bg-sunken lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      <h1 className="min-w-0 flex-1 truncate text-sm font-medium text-ink-2">{title ?? ''}</h1>

      <div
        role="radiogroup"
        aria-label={t.language}
        className="flex rounded-lg border border-line bg-surface p-0.5"
      >
        {LANGUAGES.map((l) => {
          const selected = l.code === lang
          return (
            <button
              key={l.code}
              type="button"
              role="radio"
              aria-checked={selected}
              lang={l.code}
              onClick={() => setLang(l.code)}
              title={l.label}
              className={`rounded-md px-2.5 py-1 text-[13px] leading-5 ${
                selected ? 'bg-maroon text-on-maroon' : 'text-ink-2 hover:text-ink'
              }`}
            >
              <span className="sm:hidden">{l.short}</span>
              <span className="hidden sm:inline">{l.label}</span>
            </button>
          )
        })}
      </div>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark}
        className="rounded-md p-2 text-ink-2 hover:bg-sunken"
      >
        {theme === 'dark' ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
      </button>
    </header>
  )
}

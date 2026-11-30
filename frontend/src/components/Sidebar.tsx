import { Library, MessageSquare, Plus, X } from 'lucide-react'

import { useI18n } from '../i18n/context'
import type { Conversation } from '../types'
import { BrandMark } from './BrandMark'

interface Props {
  conversations: Conversation[]
  activeId: string | null
  onSelect: (id: string) => void
  onNew: () => void
  onClose?: () => void
}

export function Sidebar({ conversations, activeId, onSelect, onNew, onClose }: Props) {
  const { t } = useI18n()

  return (
    <nav className="flex h-full w-72 flex-col border-r border-line bg-sunken" aria-label="Main">
      <div className="flex items-center gap-3 px-5 pt-5 pb-4">
        <BrandMark className="size-8 shrink-0" />
        <div className="min-w-0">
          <p className="text-[17px] leading-tight font-semibold tracking-tight">LankaLex</p>
          <p className="truncate text-[13px] text-ink-3">{t.tagline}</p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeMenu}
            className="ml-auto rounded-md p-1.5 text-ink-2 hover:bg-line/60 lg:hidden"
          >
            <X className="size-5" />
          </button>
        )}
      </div>

      <div className="px-3">
        <button
          type="button"
          onClick={onNew}
          className="flex w-full items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 text-left text-sm font-medium shadow-[0_1px_0_var(--line)] hover:border-ink-3"
        >
          <Plus className="size-4 text-maroon" />
          {t.newChat}
        </button>
      </div>

      <div className="mt-6 min-h-0 flex-1 overflow-y-auto px-3">
        <h2 className="px-2 pb-2 text-[13px] font-medium text-ink-3">{t.recent}</h2>
        {conversations.length === 0 ? (
          <p className="px-2 text-sm text-ink-3">{t.noRecent}</p>
        ) : (
          <ul className="space-y-0.5">
            {conversations.map((c) => {
              const isActive = c.id === activeId
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(c.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative flex w-full items-start gap-2.5 rounded-md px-2 py-2 text-left text-sm ${
                      isActive ? 'bg-surface text-ink' : 'text-ink-2 hover:bg-line/50'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-maroon" />
                    )}
                    <MessageSquare className="mt-0.5 size-4 shrink-0 text-ink-3" />
                    <span className="line-clamp-2">{c.title}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <div className="border-t border-line px-3 py-3">
        <div
          className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm text-ink-3"
          aria-disabled="true"
        >
          <Library className="size-4" />
          {t.library}
          <span className="ml-auto rounded-full bg-line/70 px-2 py-0.5 text-xs text-ink-2">
            {t.soon}
          </span>
        </div>
        <p className="px-2 pt-2 text-xs text-ink-3">{t.disclaimer}</p>
      </div>
    </nav>
  )
}

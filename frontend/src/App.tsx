import { useEffect, useRef, useState } from 'react'

import { Composer } from './components/Composer'
import { EmptyState } from './components/EmptyState'
import { Header } from './components/Header'
import { MessageItem } from './components/MessageItem'
import { Sidebar } from './components/Sidebar'
import { SourcePanel } from './components/SourcePanel'
import { useChat } from './hooks/useChat'
import { useTheme } from './hooks/useTheme'
import { useI18n } from './i18n/context'

interface SourceSelection {
  messageId: string
  index: number
}

export default function App() {
  const { lang, t } = useI18n()
  const { theme, toggle } = useTheme()
  const chat = useChat(lang)
  const [menuOpen, setMenuOpen] = useState(false)
  const [source, setSource] = useState<SourceSelection | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const messages = chat.active?.messages ?? []
  const sourceMessage = source ? messages.find((m) => m.id === source.messageId) : undefined
  const lastStatus = messages.at(-1)?.status

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages.length, lastStatus])

  useEffect(() => {
    if (!menuOpen && !source) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      setSource(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen, source])

  const selectConversation = (id: string) => {
    chat.select(id)
    setSource(null)
    setMenuOpen(false)
  }

  const startNew = () => {
    chat.startNew()
    setSource(null)
    setMenuOpen(false)
  }

  const sidebar = (onClose?: () => void) => (
    <Sidebar
      conversations={chat.conversations}
      activeId={chat.activeId}
      onSelect={selectConversation}
      onNew={startNew}
      onClose={onClose}
    />
  )

  return (
    <div className="flex h-full overflow-hidden">
      <div className="hidden lg:block">{sidebar()}</div>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="panel-in relative z-10">{sidebar(() => setMenuOpen(false))}</div>
          <button
            type="button"
            aria-label={t.closeMenu}
            className="flex-1 bg-ink/30"
            onClick={() => setMenuOpen(false)}
          />
        </div>
      )}

      <main className="flex min-w-0 flex-1 flex-col">
        <Header
          title={chat.active?.title ?? null}
          theme={theme}
          onToggleTheme={toggle}
          onOpenMenu={() => setMenuOpen(true)}
        />

        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <EmptyState onAsk={chat.send} />
          ) : (
            <div className="mx-auto w-full max-w-[46rem] space-y-7 px-4 py-8 sm:px-6" aria-live="polite">
              {messages.map((m) => (
                <MessageItem
                  key={m.id}
                  message={m}
                  activeCitation={source?.messageId === m.id ? source.index : null}
                  onCite={(messageId, index) => setSource({ messageId, index })}
                  onRetry={chat.retry}
                />
              ))}
            </div>
          )}
        </div>

        <Composer disabled={chat.isBusy} onSend={chat.send} />
        <p className="pb-3 text-center text-xs text-ink-3 lg:hidden">{t.disclaimer}</p>
      </main>

      {source && sourceMessage?.citations && (
        <div className="fixed inset-0 z-30 flex justify-end bg-ink/30 xl:static xl:z-auto xl:bg-transparent">
          <SourcePanel
            citations={sourceMessage.citations}
            activeIndex={source.index}
            onSelect={(index) => setSource({ messageId: sourceMessage.id, index })}
            onClose={() => setSource(null)}
          />
        </div>
      )}
    </div>
  )
}

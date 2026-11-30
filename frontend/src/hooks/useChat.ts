import { useCallback, useEffect, useRef, useState } from 'react'

import { ApiError, askQuestion } from '../lib/api'
import { readJSON, writeJSON } from '../lib/storage'
import type { Conversation, Language, Message } from '../types'

const KEY = 'lankalex.conversations'
const MAX_SAVED = 30

const newId = () => crypto.randomUUID()

function titleFrom(question: string): string {
  const clean = question.replace(/\s+/g, ' ').trim()
  return clean.length > 60 ? `${clean.slice(0, 57)}…` : clean
}

export function useChat(language: Language) {
  const [conversations, setConversations] = useState<Conversation[]>(() =>
    // Drop answers that were still loading when the page closed.
    readJSON<Conversation[]>(KEY, []).map((c) => ({
      ...c,
      messages: c.messages.filter((m) => m.status !== 'pending'),
    })),
  )
  const [activeId, setActiveId] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    writeJSON(KEY, conversations.slice(0, MAX_SAVED))
  }, [conversations])

  const active = conversations.find((c) => c.id === activeId) ?? null
  const isBusy = active?.messages.some((m) => m.status === 'pending') ?? false

  const patchMessage = useCallback((convId: string, msgId: string, patch: Partial<Message>) => {
    setConversations((list) =>
      list.map((c) =>
        c.id !== convId
          ? c
          : { ...c, messages: c.messages.map((m) => (m.id === msgId ? { ...m, ...patch } : m)) },
      ),
    )
  }, [])

  const request = useCallback(
    async (convId: string, assistantId: string, question: string, history: Message[]) => {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      try {
        const res = await askQuestion(
          {
            question,
            language,
            history: history
              .filter((m) => m.status === 'done')
              .slice(-10)
              .map((m) => ({ role: m.role, content: m.content })),
          },
          controller.signal,
        )
        patchMessage(convId, assistantId, {
          status: 'done',
          content: res.answer,
          language: res.language,
          citations: res.citations,
          answered: res.answered,
          isMock: res.is_mock,
        })
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return
        patchMessage(convId, assistantId, {
          status: 'error',
          errorKind: err instanceof ApiError ? err.kind : 'network',
        })
      }
    },
    [language, patchMessage],
  )

  const send = useCallback(
    (raw: string) => {
      const question = raw.trim()
      if (!question || isBusy) return

      const user: Message = { id: newId(), role: 'user', content: question, status: 'done' }
      const assistant: Message = { id: newId(), role: 'assistant', content: '', status: 'pending' }
      const history = active?.messages ?? []
      const convId = active?.id ?? newId()

      setConversations((list) => {
        const existing = list.find((c) => c.id === convId)
        const updated: Conversation = existing
          ? { ...existing, messages: [...existing.messages, user, assistant], updatedAt: Date.now() }
          : { id: convId, title: titleFrom(question), messages: [user, assistant], updatedAt: Date.now() }
        return [updated, ...list.filter((c) => c.id !== convId)]
      })
      setActiveId(convId)
      void request(convId, assistant.id, question, history)
    },
    [active, isBusy, request],
  )

  const retry = useCallback(
    (assistantId: string) => {
      if (!active) return
      const index = active.messages.findIndex((m) => m.id === assistantId)
      const question = active.messages[index - 1]
      if (index < 1 || question?.role !== 'user') return
      patchMessage(active.id, assistantId, { status: 'pending', errorKind: undefined })
      void request(active.id, assistantId, question.content, active.messages.slice(0, index - 1))
    },
    [active, patchMessage, request],
  )

  const startNew = useCallback(() => {
    abortRef.current?.abort()
    setActiveId(null)
  }, [])

  return {
    conversations,
    active,
    activeId,
    isBusy,
    send,
    retry,
    startNew,
    select: setActiveId,
  }
}

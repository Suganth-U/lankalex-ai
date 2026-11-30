import { AlertCircle, FileText, Info, RotateCcw } from 'lucide-react'

import { useI18n } from '../i18n/context'
import type { Message } from '../types'
import { AnswerText } from './AnswerText'

interface Props {
  message: Message
  activeCitation: number | null
  onCite: (messageId: string, index: number) => void
  onRetry: (messageId: string) => void
}

export function MessageItem({ message, activeCitation, onCite, onRetry }: Props) {
  const { t } = useI18n()

  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-md bg-teal-soft px-4 py-2.5 whitespace-pre-wrap text-ink">
          <span className="sr-only">{t.you}: </span>
          {message.content}
        </p>
      </div>
    )
  }

  if (message.status === 'pending') {
    return (
      <div className="flex items-center gap-2 py-2 text-sm text-ink-3" role="status">
        <span className="flex gap-1" aria-hidden="true">
          <span className="thinking-dot size-1.5 rounded-full bg-maroon" />
          <span className="thinking-dot size-1.5 rounded-full bg-maroon" />
          <span className="thinking-dot size-1.5 rounded-full bg-maroon" />
        </span>
        {t.thinking}
      </div>
    )
  }

  if (message.status === 'error') {
    return (
      <div
        role="alert"
        className="flex items-start gap-3 rounded-lg border border-maroon/30 bg-maroon-soft px-4 py-3 text-sm"
      >
        <AlertCircle className="mt-0.5 size-4 shrink-0 text-maroon" />
        <p className="flex-1 text-ink">
          {message.errorKind === 'server' ? t.errorServer : t.errorNetwork}
        </p>
        <button
          type="button"
          onClick={() => onRetry(message.id)}
          className="flex shrink-0 items-center gap-1.5 font-medium text-maroon hover:underline"
        >
          <RotateCcw className="size-3.5" />
          {t.retry}
        </button>
      </div>
    )
  }

  const citations = message.citations ?? []
  const valid = new Set(citations.map((c) => c.index))

  return (
    <article className="space-y-3" lang={message.language}>
      {message.isMock && (
        <p className="flex items-center gap-1.5 text-[13px] text-ink-3">
          <Info className="size-3.5" />
          {t.sampleNotice}
        </p>
      )}
      <div className="prose-answer whitespace-pre-wrap text-ink">
        {message.answered === false ? (
          t.notFound
        ) : (
          <AnswerText
            text={message.content}
            validIndexes={valid}
            activeIndex={activeCitation}
            onCite={(n) => onCite(message.id, n)}
          />
        )}
      </div>

      {citations.length > 0 && (
        <ul className="flex flex-wrap gap-2 pt-1">
          {citations.map((c) => {
            const active = c.index === activeCitation
            return (
              <li key={c.index}>
                <button
                  type="button"
                  onClick={() => onCite(message.id, c.index)}
                  className={`flex max-w-[22rem] items-center gap-2 rounded-md border py-1.5 pr-3 pl-1.5 text-left text-[13px] ${
                    active
                      ? 'border-maroon bg-maroon-soft'
                      : 'border-line bg-surface hover:border-ink-3'
                  }`}
                >
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-[4px] bg-maroon text-[11px] font-semibold text-on-maroon">
                    {c.index}
                  </span>
                  <FileText className="size-3.5 shrink-0 text-ink-3" />
                  <span className="truncate text-ink">{c.document_title}</span>
                  {c.page != null && (
                    <span className="shrink-0 text-ink-3">
                      {t.page} {c.page}
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </article>
  )
}

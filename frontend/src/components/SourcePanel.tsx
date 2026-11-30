import { ExternalLink, X } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { useI18n } from '../i18n/context'
import type { Citation } from '../types'

interface Props {
  citations: Citation[]
  activeIndex: number | null
  onSelect: (index: number) => void
  onClose: () => void
}

/** The "margin notes" column: sources for the selected answer. */
export function SourcePanel({ citations, activeIndex, onSelect, onClose }: Props) {
  const { t } = useI18n()
  const activeRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [activeIndex])

  return (
    <aside
      aria-label={t.sources}
      className="panel-in flex h-full w-full flex-col border-l border-line bg-surface sm:w-[22rem]"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-line px-5">
        <h2 className="text-sm font-semibold">{t.sources}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeSources}
          className="rounded-md p-1.5 text-ink-2 hover:bg-sunken"
        >
          <X className="size-[18px]" />
        </button>
      </div>

      <ol className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        {citations.map((c) => {
          const active = c.index === activeIndex
          return (
            <li key={c.index} ref={active ? activeRef : undefined}>
              <div
                className={`relative rounded-lg border p-4 pl-5 ${
                  active ? 'border-maroon/40 bg-paper' : 'border-line'
                }`}
              >
                <span
                  className={`absolute inset-y-3 left-0 w-[3px] rounded-full ${
                    active ? 'bg-maroon' : 'bg-line'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => onSelect(c.index)}
                  className="flex w-full items-start gap-2.5 text-left"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[4px] bg-maroon text-[11px] font-semibold text-on-maroon">
                    {c.index}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm leading-snug font-medium text-ink">
                      {c.document_title}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-ink-3">
                      {[c.section, c.page != null ? `${t.page} ${c.page}` : null]
                        .filter(Boolean)
                        .join(', ')}
                    </span>
                  </span>
                </button>

                <blockquote
                  className={`mt-3 font-serif text-[15px] leading-relaxed text-ink-2 ${
                    active ? 'rounded bg-saffron-soft px-2 py-1 -mx-2' : ''
                  }`}
                >
                  {c.excerpt}
                </blockquote>

                {c.source_url && (
                  <a
                    href={c.source_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-teal hover:underline"
                  >
                    {t.openOriginal}
                    <ExternalLink className="size-3.5" />
                  </a>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </aside>
  )
}

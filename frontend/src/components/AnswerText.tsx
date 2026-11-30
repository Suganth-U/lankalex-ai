import { Fragment } from 'react'

import { useI18n } from '../i18n/context'

interface Props {
  text: string
  validIndexes: Set<number>
  activeIndex: number | null
  onCite: (index: number) => void
}

/** Renders answer text, turning [n] markers into clickable citation tabs. */
export function AnswerText({ text, validIndexes, activeIndex, onCite }: Props) {
  const { t } = useI18n()
  const parts = text.split(/(\[\d+\])/g)

  return (
    <>
      {parts.map((part, i) => {
        const match = /^\[(\d+)\]$/.exec(part)
        const n = match ? Number(match[1]) : null
        if (n === null || !validIndexes.has(n)) return <Fragment key={i}>{part}</Fragment>
        const active = n === activeIndex
        return (
          <button
            key={i}
            type="button"
            onClick={() => onCite(n)}
            aria-label={`${t.viewSource} ${n}`}
            className={`mx-0.5 inline-flex h-[1.35em] min-w-[1.35em] -translate-y-[0.1em] items-center justify-center rounded-[4px] px-1 align-middle font-sans text-[0.72em] font-semibold ${
              active
                ? 'bg-maroon text-on-maroon'
                : 'bg-maroon-soft text-maroon hover:bg-maroon hover:text-on-maroon'
            }`}
          >
            {n}
          </button>
        )
      })}
    </>
  )
}

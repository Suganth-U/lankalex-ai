import { ArrowUp } from 'lucide-react'
import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react'

import { useI18n } from '../i18n/context'

const MAX_LENGTH = 2000

export function Composer({ disabled, onSend }: { disabled: boolean; onSend: (q: string) => void }) {
  const { t } = useI18n()
  const [value, setValue] = useState('')
  const ref = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
  }, [value])

  const submit = (e?: FormEvent) => {
    e?.preventDefault()
    if (disabled || !value.trim()) return
    onSend(value)
    setValue('')
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-[46rem] px-4 pb-4 sm:px-6">
      <div className="flex items-end gap-2 rounded-xl border border-line bg-surface p-2 pl-4 shadow-[0_1px_2px_rgb(28_35_33/0.06)] focus-within:border-teal">
        <label htmlFor="question" className="sr-only">
          {t.placeholder}
        </label>
        <textarea
          id="question"
          ref={ref}
          rows={1}
          value={value}
          maxLength={MAX_LENGTH}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={t.placeholder}
          className="max-h-[200px] min-h-[24px] flex-1 resize-none bg-transparent py-1.5 text-[15px] leading-6 text-ink outline-none placeholder:text-ink-3"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          aria-label={t.send}
          className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-maroon text-on-maroon hover:bg-maroon-hover disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ArrowUp className="size-[18px]" />
        </button>
      </div>
      <p className="mt-2 hidden text-center text-xs text-ink-3 sm:block">{t.hint}</p>
    </form>
  )
}

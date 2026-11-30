import { useI18n } from '../i18n/context'
import { HERO, LANGUAGES, SUGGESTIONS } from '../i18n/strings'

export function EmptyState({ onAsk }: { onAsk: (question: string) => void }) {
  const { lang, t } = useI18n()
  const others = LANGUAGES.filter((l) => l.code !== lang)

  return (
    <div className="mx-auto w-full max-w-[42rem] px-4 pt-[12vh] pb-10 sm:px-6">
      <div className="border-l-[3px] border-maroon pl-5">
        <p lang={lang} className="font-serif text-[2rem] leading-[1.2] font-semibold sm:text-[2.5rem]">
          {HERO[lang]}
        </p>
        {others.map((l) => (
          <p key={l.code} lang={l.code} className="mt-1.5 font-serif text-lg text-ink-3 sm:text-xl">
            {HERO[l.code]}
          </p>
        ))}
      </div>

      <p className="mt-6 max-w-[34rem] text-ink-2">{t.heroSub}</p>

      <h2 className="mt-10 text-[13px] font-medium text-ink-3">{t.tryAsking}</h2>
      <ul className="mt-2 divide-y divide-line border-y border-line">
        {SUGGESTIONS[lang].map((q) => (
          <li key={q}>
            <button
              type="button"
              onClick={() => onAsk(q)}
              className="group flex w-full items-center gap-3 py-3 text-left text-[15px] text-ink hover:text-maroon"
            >
              <span className="h-4 w-[3px] shrink-0 rounded-full bg-line group-hover:bg-maroon" />
              {q}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

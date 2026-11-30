import type { ChatResponse, Language } from '../types'

/*
  Demo mode: used when the site is hosted without the API (VITE_DEMO_MODE=true).
  Mirrors MockRagPipeline in backend/app/services/rag.py so the UI behaves the same.
*/

const ANSWERS: Record<Language, string> = {
  en:
    "This is a sample answer. The document index isn't connected yet, so nothing here " +
    'comes from a real Act. Once documents are indexed, answers will quote Sri Lankan ' +
    'Acts and gazettes and cite each source like this [1].',
  si:
    'මෙය නියැදි පිළිතුරකි. ලේඛන දර්ශකය තවම සම්බන්ධ කර නැත. ලේඛන ඇතුළත් කළ පසු, ' +
    'පිළිතුරු ශ්‍රී ලංකා පනත් සහ ගැසට් පත්‍ර මත පදනම් වී මෙලෙස මූලාශ්‍ර දක්වයි [1].',
  ta:
    'இது ஒரு மாதிரிப் பதில். ஆவணக் குறியீடு இன்னும் இணைக்கப்படவில்லை. ஆவணங்கள் ' +
    'சேர்க்கப்பட்ட பின், பதில்கள் இலங்கைச் சட்டங்கள் மற்றும் வர்த்தமானிகளை ' +
    'அடிப்படையாகக் கொண்டு இவ்வாறு மூலங்களைக் குறிப்பிடும் [1].',
}

export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true'

export async function demoAnswer(language: Language, signal?: AbortSignal): Promise<ChatResponse> {
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, 700)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
  return {
    answer: ANSWERS[language],
    language,
    citations: [
      {
        index: 1,
        document_id: 'sample-pdpa-2022',
        document_title: 'Personal Data Protection Act, No. 9 of 2022',
        section: 'Sample section',
        page: 1,
        excerpt: 'The matching passage from the Act will appear here after indexing.',
        source_url: null,
      },
    ],
    answered: true,
    is_mock: true,
  }
}

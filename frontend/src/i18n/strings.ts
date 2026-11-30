import type { Language } from '../types'

/*
  Interface text in the three national languages.
  Sinhala and Tamil strings should be reviewed by a native speaker before launch.
*/

export const LANGUAGES: { code: Language; label: string; short: string }[] = [
  { code: 'si', label: 'සිංහල', short: 'සිං' },
  { code: 'ta', label: 'தமிழ்', short: 'தமி' },
  { code: 'en', label: 'English', short: 'EN' },
]

/** The opening prompt, shown in all three scripts on the empty screen. */
export const HERO: Record<Language, string> = {
  en: 'Ask about Sri Lankan law.',
  si: 'ශ්‍රී ලංකා නීතිය ගැන අසන්න.',
  ta: 'இலங்கைச் சட்டம் பற்றிக் கேளுங்கள்.',
}

export const SUGGESTIONS: Record<Language, string[]> = {
  en: [
    'What counts as personal data under the PDPA?',
    'Who has to pay APIT on their salary?',
    'How do I get a copy of a birth certificate?',
    'What does the Constitution say about freedom of expression?',
  ],
  si: [
    'PDPA යටතේ පුද්ගලික දත්ත ලෙස සැලකෙන්නේ මොනවාද?',
    'වැටුප මත APIT ගෙවිය යුත්තේ කවුද?',
    'උප්පැන්න සහතිකයක පිටපතක් ලබා ගන්නේ කෙසේද?',
    'භාෂණයේ නිදහස ගැන ආණ්ඩුක්‍රම ව්‍යවස්ථාව කියන්නේ කුමක්ද?',
  ],
  ta: [
    'PDPA இன் கீழ் தனிப்பட்ட தரவு என்பது எது?',
    'சம்பளத்தில் APIT யார் செலுத்த வேண்டும்?',
    'பிறப்புச் சான்றிதழின் பிரதியை எப்படிப் பெறுவது?',
    'கருத்துச் சுதந்திரம் பற்றி அரசியலமைப்பு என்ன சொல்கிறது?',
  ],
}

const en = {
  tagline: 'Sri Lankan law, in your language',
  newChat: 'New chat',
  recent: 'Recent',
  noRecent: 'Your questions will be listed here.',
  library: 'Document library',
  soon: 'Soon',
  heroSub:
    'Answers come from Acts, gazettes and government guides, and show the page each one came from.',
  tryAsking: 'Try asking',
  placeholder: 'Ask a question in English, සිංහල or தமிழ்',
  send: 'Send question',
  hint: 'Enter to send, Shift + Enter for a new line',
  thinking: 'Searching the documents',
  sources: 'Sources',
  closeSources: 'Close sources',
  page: 'Page',
  openOriginal: 'Open original',
  viewSource: 'Show source',
  sampleNotice: 'Sample answer. Documents are not connected yet.',
  notFound: 'The documents I have don’t cover this.',
  errorNetwork: 'Can’t reach the server. Check that the API is running, then try again.',
  errorServer: 'The server returned an error. Try again in a moment.',
  retry: 'Try again',
  disclaimer: 'For information only. This is not legal advice.',
  language: 'Language',
  themeToLight: 'Switch to light theme',
  themeToDark: 'Switch to dark theme',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  you: 'You',
}

export type Strings = typeof en

const si: Strings = {
  tagline: 'ශ්‍රී ලංකා නීතිය, ඔබේ භාෂාවෙන්',
  newChat: 'නව සංවාදය',
  recent: 'මෑත',
  noRecent: 'ඔබේ ප්‍රශ්න මෙහි පෙන්වනු ඇත.',
  library: 'ලේඛන පුස්තකාලය',
  soon: 'ළඟදීම',
  heroSub:
    'පිළිතුරු පනත්, ගැසට් පත්‍ර සහ රජයේ මාර්ගෝපදේශ වලින් ලැබෙන අතර, එක් එක් පිළිතුර ලබාගත් පිටුවද දක්වයි.',
  tryAsking: 'මෙසේ අසා බලන්න',
  placeholder: 'English, සිංහල හෝ தமிழ் භාෂාවෙන් ප්‍රශ්නයක් අසන්න',
  send: 'ප්‍රශ්නය යවන්න',
  hint: 'යැවීමට Enter, නව පේළියකට Shift + Enter',
  thinking: 'ලේඛන සොයමින්',
  sources: 'මූලාශ්‍ර',
  closeSources: 'මූලාශ්‍ර වසන්න',
  page: 'පිටුව',
  openOriginal: 'මුල් ලේඛනය විවෘත කරන්න',
  viewSource: 'මූලාශ්‍රය පෙන්වන්න',
  sampleNotice: 'නියැදි පිළිතුරකි. ලේඛන තවම සම්බන්ධ කර නැත.',
  notFound: 'මා සතු ලේඛනවල මේ පිළිබඳ තොරතුරු නැත.',
  errorNetwork: 'සේවාදායකයට සම්බන්ධ විය නොහැක. API ක්‍රියාත්මකදැයි පරීක්ෂා කර නැවත උත්සාහ කරන්න.',
  errorServer: 'සේවාදායකයේ දෝෂයක් ඇති විය. මොහොතකින් නැවත උත්සාහ කරන්න.',
  retry: 'නැවත උත්සාහ කරන්න',
  disclaimer: 'තොරතුරු සඳහා පමණි. මෙය නීති උපදෙසක් නොවේ.',
  language: 'භාෂාව',
  themeToLight: 'ආලෝක තේමාවට මාරු වන්න',
  themeToDark: 'අඳුරු තේමාවට මාරු වන්න',
  openMenu: 'මෙනුව විවෘත කරන්න',
  closeMenu: 'මෙනුව වසන්න',
  you: 'ඔබ',
}

const ta: Strings = {
  tagline: 'இலங்கைச் சட்டம், உங்கள் மொழியில்',
  newChat: 'புதிய உரையாடல்',
  recent: 'சமீபத்தியவை',
  noRecent: 'உங்கள் கேள்விகள் இங்கே காட்டப்படும்.',
  library: 'ஆவண நூலகம்',
  soon: 'விரைவில்',
  heroSub:
    'பதில்கள் சட்டங்கள், வர்த்தமானிகள் மற்றும் அரச வழிகாட்டிகளிலிருந்து, அவை எடுக்கப்பட்ட பக்கத்துடன் வழங்கப்படும்.',
  tryAsking: 'இப்படிக் கேட்டுப் பாருங்கள்',
  placeholder: 'English, සිංහල அல்லது தமிழில் கேள்வி கேளுங்கள்',
  send: 'கேள்வியை அனுப்பு',
  hint: 'அனுப்ப Enter, புதிய வரிக்கு Shift + Enter',
  thinking: 'ஆவணங்களில் தேடுகிறது',
  sources: 'மூலங்கள்',
  closeSources: 'மூலங்களை மூடு',
  page: 'பக்கம்',
  openOriginal: 'மூல ஆவணத்தைத் திற',
  viewSource: 'மூலத்தைக் காட்டு',
  sampleNotice: 'இது மாதிரிப் பதில். ஆவணங்கள் இன்னும் இணைக்கப்படவில்லை.',
  notFound: 'என்னிடமுள்ள ஆவணங்களில் இது பற்றிய தகவல் இல்லை.',
  errorNetwork: 'சேவையகத்தை அணுக முடியவில்லை. API இயங்குகிறதா எனச் சரிபார்த்து மீண்டும் முயலுங்கள்.',
  errorServer: 'சேவையகத்தில் பிழை ஏற்பட்டது. சிறிது நேரத்தில் மீண்டும் முயலுங்கள்.',
  retry: 'மீண்டும் முயல்க',
  disclaimer: 'தகவலுக்கு மட்டுமே. இது சட்ட ஆலோசனை அல்ல.',
  language: 'மொழி',
  themeToLight: 'வெளிர் தீமுக்கு மாற்று',
  themeToDark: 'இருண்ட தீமுக்கு மாற்று',
  openMenu: 'மெனுவைத் திற',
  closeMenu: 'மெனுவை மூடு',
  you: 'நீங்கள்',
}

export const STRINGS: Record<Language, Strings> = { en, si, ta }

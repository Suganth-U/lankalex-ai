/** Mirrors backend/app/schemas. Keep in sync with the API contract. */

export type Language = 'en' | 'si' | 'ta'

export interface Citation {
  index: number
  document_id: string
  document_title: string
  section: string | null
  page: number | null
  excerpt: string
  source_url: string | null
  score?: number | null
}

export interface ChatResponse {
  answer: string
  language: Language
  citations: Citation[]
  answered: boolean
  is_mock: boolean
}

export interface ChatTurn {
  role: 'user' | 'assistant'
  content: string
}

export type MessageStatus = 'pending' | 'done' | 'error'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  status: MessageStatus
  language?: Language
  citations?: Citation[]
  answered?: boolean
  isMock?: boolean
  errorKind?: 'network' | 'server'
}

export interface Conversation {
  id: string
  title: string
  messages: Message[]
  updatedAt: number
}

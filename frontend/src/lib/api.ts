import type { ChatResponse, ChatTurn, Language } from '../types'
import { DEMO_MODE, demoAnswer } from './demo'

const BASE_URL: string = import.meta.env.VITE_API_URL ?? '/api'

export class ApiError extends Error {
  readonly kind: 'network' | 'server'
  readonly status: number

  constructor(kind: 'network' | 'server', status = 0) {
    super(kind === 'network' ? 'Network error' : `Server error ${status}`)
    this.kind = kind
    this.status = status
  }
}

export interface AskRequest {
  question: string
  language: Language
  history: ChatTurn[]
}

export async function askQuestion(body: AskRequest, signal?: AbortSignal): Promise<ChatResponse> {
  if (DEMO_MODE) return demoAnswer(body.language, signal)

  let res: Response
  try {
    res = await fetch(`${BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    })
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err
    throw new ApiError('network')
  }
  if (!res.ok) throw new ApiError('server', res.status)
  return (await res.json()) as ChatResponse
}

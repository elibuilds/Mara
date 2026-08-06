// Shared domain types for the MARA frontend.
// These will be refined with generated Supabase Database types later.

export type PracticeMode = 'conversation' | 'presentation' | 'interview'

export type SessionStatus = 'active' | 'completed' | 'archived'

export interface PracticeSession {
  id: string
  user_id: string
  title: string
  mode: PracticeMode
  status: SessionStatus
  created_at: string
  updated_at: string
}

export interface Conversation {
  id: string
  session_id: string
  user_id: string
  role: 'user' | 'assistant'
  content: string
  created_at: string
}

export interface SpeechMetrics {
  words_per_minute: number
  pause_frequency: number
  pause_duration: number
  filler_word_count: number
  transcript_length: number
  question_answer_balance: number
}

export interface FeedbackRecord {
  id: string
  session_id: string
  user_id: string
  overall_score: number
  metrics: SpeechMetrics
  strengths: string[]
  improvements: string[]
  recommendations: string[]
  created_at: string
}

import { supabase } from '../lib/supabase'

/**
 * Central place for MARA API calls.
 * - Auth + CRUD go straight through the Supabase client.
 * - Speech/feedback/websocket operations go through the FastAPI backend.
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function getAuthToken(): Promise<string | null> {
  const {
    data: { session },
  } = await supabase.auth.getSession()
  return session?.access_token ?? null
}

export async function transcribeAudio(
  sessionId: string,
  audioBlob: Blob,
): Promise<{ transcript: string }> {
  const token = await getAuthToken()
  const formData = new FormData()
  formData.append('session_id', sessionId)
  formData.append('file', audioBlob)

  const res = await fetch(`${API_URL}/api/speech/transcribe`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  })

  if (!res.ok) {
    throw new Error('Transcription failed')
  }
  return res.json()
}

export async function generateFeedback(
  sessionId: string,
): Promise<{ status: string }> {
  const token = await getAuthToken()
  const res = await fetch(`${API_URL}/api/feedback/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ session_id: sessionId }),
  })

  if (!res.ok) {
    throw new Error('Feedback generation failed')
  }
  return res.json()
}

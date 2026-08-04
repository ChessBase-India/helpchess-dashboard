import type { NextRequest } from 'next/server'

import type { SessionPayload, SessionUser } from '@/types'

export const SESSION_COOKIE = 'hc_session'

// 7-day expiry
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000

export function createSession(user: SessionUser): string {
  const payload: SessionPayload = {
    user,
    exp: Date.now() + SESSION_TTL_MS,
  }
  return Buffer.from(JSON.stringify(payload)).toString('base64')
}

export function decodeSession(raw: string): SessionPayload | null {
  try {
    const payload = JSON.parse(Buffer.from(raw, 'base64').toString('utf-8')) as SessionPayload
    if (payload.exp < Date.now()) {
      return null
    }
    return payload
  } catch {
    return null
  }
}

export function getSession(req: NextRequest): SessionPayload | null {
  const raw = req.cookies.get(SESSION_COOKIE)?.value
  if (!raw) {
    return null
  }
  return decodeSession(raw)
}

// Placeholder credentials — replace with real auth later
export const PLACEHOLDER_USERS: SessionUser[] = [
  { id: '1', email: 'admin@hc.internal', name: 'Admin User' },
]

export const PLACEHOLDER_PASSWORD = 'password'

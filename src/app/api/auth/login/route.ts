import { NextResponse } from 'next/server'
import {
  SESSION_COOKIE,
  createSession,
  PLACEHOLDER_USERS,
  PLACEHOLDER_PASSWORD,
} from '@/lib/auth'

export async function POST(request: Request) {
  const { email, password } = await request.json()

  const user = PLACEHOLDER_USERS.find((u) => u.email === email)
  if (!user || password !== PLACEHOLDER_PASSWORD) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }

  const token = createSession(user)
  const response = NextResponse.json({ ok: true, user })

  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })

  return response
}

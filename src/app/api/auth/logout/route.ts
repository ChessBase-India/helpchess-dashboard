import { NextResponse } from 'next/server'
import { SESSION_COOKIE } from '@/lib/auth'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001'
const COOKIE_DOMAIN = process.env.COOKIE_DOMAIN || undefined
const AUTH_COOKIE_ALLOWLIST = new Set(['access_token', 'refresh_token'])

export async function POST(request: Request) {
  try {
    const cookieHeader = request.headers.get('cookie') ?? ''
    await fetch(`${API_BASE_URL}/v1/logout`, {
      method: 'POST',
      headers: {
        cookie: cookieHeader,
      },
    }).catch(() => {
      // Backend logout failure should not prevent local session teardown
    })
  } catch {
    // Ignore fetch error on logout
  }

  const response = NextResponse.json({ ok: true })

  // Clear session cookie (host-only)
  response.cookies.delete(SESSION_COOKIE)

  // Clear auth cookies across configured domain
  for (const name of AUTH_COOKIE_ALLOWLIST) {
    response.cookies.set(name, '', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      domain: COOKIE_DOMAIN,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 0,
    })
  }

  return response
}

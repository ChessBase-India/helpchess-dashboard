import { NextResponse } from 'next/server'
import { SESSION_COOKIE } from '@/lib/auth'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001'
const CROSS_SITE_API = process.env.CROSS_SITE_API === 'true'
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

  // Clear session cookie
  response.cookies.delete(SESSION_COOKIE)

  // Clear auth cookies
  for (const name of AUTH_COOKIE_ALLOWLIST) {
    response.cookies.set(name, '', {
      httpOnly: true,
      sameSite: CROSS_SITE_API ? 'none' : 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production' || CROSS_SITE_API,
      maxAge: 0,
    })
  }

  return response
}

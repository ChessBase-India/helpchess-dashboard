import { NextResponse } from 'next/server'
import { SESSION_COOKIE, createSession } from '@/lib/auth'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001'

// Set to true when the API runs on a different registrable domain in production
// (e.g. api.helpchess.io vs app.helpchess.com) so cookies survive cross-site requests.
const CROSS_SITE_API = process.env.CROSS_SITE_API === 'true'

// Only forward cookies that are actually part of the auth contract with the backend.
const AUTH_COOKIE_ALLOWLIST = new Set(['access_token', 'refresh_token'])

interface BackendLoginResponse {
  ok: boolean
  err: string | null
  data: {
    _id: string
    email: string
    fullName: string
  }
}

function parseLoginBody(body: unknown): { email: unknown; password: unknown } | null {
  if (typeof body !== 'object' || body === null) {
    return null
  }
  const { email, password } = body as Record<string, unknown>
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return null
  }
  return { email, password }
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Malformed request body' }, { status: 400 })
  }

  const credentials = parseLoginBody(body)
  if (!credentials) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
  }

  let backendRes: Response
  try {
    backendRes = await fetch(`${API_BASE_URL}/v1/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })
  } catch {
    return NextResponse.json({ error: 'Auth service unavailable' }, { status: 502 })
  }

  const payload = (await backendRes.json().catch(() => null)) as BackendLoginResponse | null

  // Backend returns business failures as HTTP 200 with ok:false
  if (!backendRes.ok || !payload?.ok || !payload.data) {
    if (backendRes.status >= 500) {
      console.error(`Backend login failed with status ${backendRes.status}`)
      return NextResponse.json({ error: 'Auth service unavailable' }, { status: 502 })
    }
    return NextResponse.json({ error: payload?.err ?? 'Invalid credentials' }, { status: 401 })
  }

  const token = await createSession({
    id: payload.data._id,
    email: payload.data.email,
    name: payload.data.fullName,
  })

  const response = NextResponse.json({
    ok: true,
    user: { id: payload.data._id, email: payload.data.email, name: payload.data.fullName },
  })

  // Forward backend auth cookies (access_token/refresh_token) to the browser.
  // Same hostname means these are sent along to the API with credentials:'include'.
  for (const cookie of backendRes.headers.getSetCookie()) {
    const [pair] = cookie.split(';')
    const eq = pair.indexOf('=')
    if (eq === -1) {
      continue
    }
    const name = pair.slice(0, eq).trim()
    if (!AUTH_COOKIE_ALLOWLIST.has(name)) {
      continue
    }
    const maxAgeMatch = cookie.match(/Max-Age=(\d+)/i)
    response.cookies.set(name, pair.slice(eq + 1).trim(), {
      httpOnly: true,
      sameSite: CROSS_SITE_API ? 'none' : 'lax',
      path: '/',
      secure: process.env.NODE_ENV === 'production' || CROSS_SITE_API,
      ...(maxAgeMatch ? { maxAge: Number(maxAgeMatch[1]) } : {}),
    })
  }

  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })

  return response
}

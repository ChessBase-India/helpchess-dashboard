import type { NextRequest } from 'next/server'

import type { SessionPayload, SessionUser } from '@/types'

export const SESSION_COOKIE = 'hc_session'

// 7-day expiry
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000

const HMAC_PARAMS: HmacImportParams = { name: 'HMAC', hash: 'SHA-256' }

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET
  if (!secret) {
    throw new Error('AUTH_SECRET is not set — sessions cannot be signed or verified')
  }
  return secret
}

async function getSecretKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(getAuthSecret()), HMAC_PARAMS, false, [
    'sign',
    'verify',
  ])
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = ''
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(value: string): Uint8Array<ArrayBuffer> {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/')
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

export async function createSession(user: SessionUser): Promise<string> {
  const payload: SessionPayload = {
    user,
    exp: Date.now() + SESSION_TTL_MS,
  }
  const payloadBytes = new TextEncoder().encode(JSON.stringify(payload))
  const signature = await crypto.subtle.sign(HMAC_PARAMS, await getSecretKey(), payloadBytes)
  return `${toBase64Url(payloadBytes)}.${toBase64Url(new Uint8Array(signature))}`
}

export async function decodeSession(raw: string): Promise<SessionPayload | null> {
  try {
    const [payloadPart, signaturePart] = raw.split('.')
    if (!payloadPart || !signaturePart) {
      return null
    }

    const payloadBytes = fromBase64Url(payloadPart)
    const valid = await crypto.subtle.verify(
      HMAC_PARAMS,
      await getSecretKey(),
      fromBase64Url(signaturePart),
      payloadBytes,
    )
    if (!valid) {
      return null
    }

    const payload = JSON.parse(new TextDecoder().decode(payloadBytes)) as SessionPayload
    if (typeof payload.exp !== 'number' || payload.exp < Date.now()) {
      return null
    }
    return payload
  } catch {
    return null
  }
}

export async function getSession(req: NextRequest): Promise<SessionPayload | null> {
  const raw = req.cookies.get(SESSION_COOKIE)?.value
  if (!raw) {
    return null
  }
  return decodeSession(raw)
}

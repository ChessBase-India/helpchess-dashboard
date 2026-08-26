const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001'

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

interface ApiEnvelope<T> {
  ok: boolean
  err: string | null
  data: T
}

let refreshPromise: Promise<boolean> | null = null

async function refreshSession(): Promise<boolean> {
  refreshPromise ??= fetch(`${BASE_URL}/v1/refresh`, {
    method: 'POST',
    credentials: 'include',
  })
    .then((res) => res.ok)
    .catch(() => false)
    .finally(() => {
      setTimeout(() => {
        refreshPromise = null
      }, 0)
    })

  return refreshPromise
}

async function request<T>(
  path: string,
  options: RequestInit & { retry?: boolean } = {}
): Promise<T> {
  const { retry = true, ...init } = options

  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...init.headers,
    },
  })

  if (res.status === 401 && retry) {
    const refreshed = await refreshSession()
    if (refreshed) {
      return request<T>(path, { ...options, retry: false })
    }
  }

  let payload: ApiEnvelope<T> | null = null
  try {
    payload = (await res.json()) as ApiEnvelope<T>
  } catch {
    throw new ApiError(`Request failed with status ${res.status}`, res.status)
  }

  // Backend returns business errors as HTTP 200 with ok:false — treat as failure
  if (!res.ok || !payload?.ok) {
    throw new ApiError(payload?.err ?? `Request failed with status ${res.status}`, res.status)
  }

  return payload.data
}

export const apiClient = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  patch: <T>(path: string, body: unknown) =>
    request<T>(path, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: <T>(path: string) =>
    request<T>(path, { method: 'DELETE' }),
}


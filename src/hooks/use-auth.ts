'use client'

import { useQuery } from '@tanstack/react-query'

import { ApiError, apiClient } from '@/lib/api-client'
import { ADMIN_ROLE_CODE, PERMISSIONS } from '@/lib/roles'
import { type HealthzResponse, type User } from '@/types'

export const AUTH_ME_QUERY_KEY = ['auth', 'me'] as const
export const HEALTHZ_QUERY_KEY = ['system', 'healthz'] as const

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001'

export function useMeQuery() {
  return useQuery({
    queryKey: AUTH_ME_QUERY_KEY,
    queryFn: () => {
      return apiClient.get<User>('/v1/me')
    },
    staleTime: 60 * 1000, // 1 minute
  })
}

export function useHealthzQuery() {
  return useQuery({
    queryKey: HEALTHZ_QUERY_KEY,
    queryFn: async (): Promise<HealthzResponse> => {
      // /healthz returns { status: 'success' } directly without the { ok, err, data } envelope
      const res = await fetch(`${BASE_URL}/healthz`)
      if (!res.ok) {
        throw new ApiError(`Health check failed with status ${res.status}`, res.status)
      }
      return (await res.json()) as HealthzResponse
    },
    refetchInterval: 30 * 1000, // check health every 30 seconds
    retry: 2,
  })
}

export function usePermissions() {
  const meQuery = useMeQuery()
  const user = meQuery.data

  const role = user?.roleId
  const permissions = role?.permissions ?? []
  const isAdmin = role?.code === ADMIN_ROLE_CODE

  const hasPermission = (permission: string): boolean => {
    if (isAdmin) {
      return true
    }
    return permissions.includes(permission)
  }

  const canReadUsers = hasPermission(PERMISSIONS.usersRead)
  const canWriteUsers = hasPermission(PERMISSIONS.usersWrite)
  const canManageNotes = hasPermission(PERMISSIONS.notes)

  return {
    user,
    role,
    permissions,
    isAdmin,
    canReadUsers,
    canWriteUsers,
    canManageNotes,
    hasPermission,
    isLoading: meQuery.isLoading,
    isError: meQuery.isError,
    error: meQuery.error,
  }
}

'use client'

import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/api-client'
import { ADMIN_ROLE_CODE, PERMISSIONS } from '@/lib/roles'
import { type HealthzResponse, type User } from '@/types'

export const AUTH_ME_QUERY_KEY = ['auth', 'me'] as const
export const HEALTHZ_QUERY_KEY = ['system', 'healthz'] as const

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
    queryFn: () => {
      return apiClient.get<HealthzResponse>('/healthz')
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
  }
}

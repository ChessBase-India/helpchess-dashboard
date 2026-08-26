'use client'

import { useQuery } from '@tanstack/react-query'

import { apiClient } from '@/lib/api-client'
import { type Paginated, type Role, type RoleStatus } from '@/types'

export const ROLES_QUERY_KEY = ['roles'] as const

export interface RolesQueryParams {
  page?: number
  pageSize?: number
  status?: RoleStatus | 'all'
}

function buildRolesSearchParams({ page = 1, pageSize = 50, status = 'active' }: RolesQueryParams): string {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  })
  if (status && status !== 'all') {
    params.set('status', status)
  }
  return params.toString()
}

export function useRolesQuery(params: RolesQueryParams = {}) {
  return useQuery({
    queryKey: [...ROLES_QUERY_KEY, params],
    queryFn: () => {
      return apiClient.get<Paginated<Role>>(`/v1/roles?${buildRolesSearchParams(params)}`)
    },
  })
}

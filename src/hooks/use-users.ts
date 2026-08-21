'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { apiClient } from '@/lib/api-client'
import { type CreateUserPayload, type Paginated, type UpdateUserPayload, type User, type UserStatus } from '@/types'

const USERS_QUERY_KEY = ['users'] as const

export interface UsersQueryParams {
  page?: number
  pageSize?: number
  status?: UserStatus | 'all'
}

function buildUsersSearchParams({ page = 1, pageSize = 10, status }: UsersQueryParams): string {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  })
  if (status && status !== 'all') {
    params.set('status', status)
  }
  return params.toString()
}

export function useUsersQuery(params: UsersQueryParams = {}) {
  return useQuery({
    queryKey: [...USERS_QUERY_KEY, params],
    queryFn: () => apiClient.get<Paginated<User>>(`/v1/users?${buildUsersSearchParams(params)}`),
  })
}

export function useCreateUserMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateUserPayload) => apiClient.post<{ id: string }>('/v1/users', payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
      toast.success('User created successfully')
    },
    onError: (error: Error) => {
      toast.error('Failed to create user', { description: error.message })
    },
  })
}

export function useUpdateUserMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ userId, payload }: { userId: string; payload: UpdateUserPayload }) =>
      apiClient.patch<{ id: string }>(`/v1/users/${userId}`, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY })
      toast.success('User updated successfully')
    },
    onError: (error: Error) => {
      toast.error('Failed to update user', { description: error.message })
    },
  })
}

'use client'

import { useState } from 'react'
import { UserPlus, ShieldAlert } from 'lucide-react'

import { useUsersQuery } from '@/hooks/use-users'
import { usePermissions } from '@/hooks/use-auth'
import { UserSearchFilters } from '@/components/users/UserSearchFilters'
import { UsersTable } from '@/components/users/UsersTable'
import { UserFormModal } from '@/components/users/UserFormModal'
import { Button } from '@/components/ui/button'
import { type User, type UserStatus } from '@/types'

const PAGE_SIZE = 10

export function UsersClient() {
  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState<UserStatus | 'all'>('all')
  const [formOpen, setFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)

  const { canWriteUsers, isLoading: isAuthLoading, isError: isAuthError } = usePermissions()
  const query = useUsersQuery({ page, pageSize: PAGE_SIZE, status: statusFilter })
  const data = query.data

  const handleAddUser = () => {
    setEditingUser(null)
    setFormOpen(true)
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setFormOpen(true)
  }

  const handleStatusChange = (status: UserStatus | 'all') => {
    setStatusFilter(status)
    setPage(1)
  }

  return (
    <div className="space-y-6">
      {/* Header & Primary CTA */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {data ? `Showing ${data.items.length} of ${data.total} users` : 'Loading users…'}
        </p>
        <Button
          onClick={handleAddUser}
          disabled={!canWriteUsers && !isAuthLoading}
          title={!canWriteUsers && !isAuthLoading ? 'Requires users.write permission' : undefined}
          className="group rounded-full px-5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none"
        >
          <UserPlus className="mr-1.5 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110" />
          Add New User
        </Button>
      </div>

      {isAuthError && (
        <div className="flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-2.5 text-xs text-destructive">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>Couldn&apos;t verify your permissions — try reloading the page.</span>
        </div>
      )}

      {!canWriteUsers && !isAuthLoading && !isAuthError && (
        <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-muted/40 px-4 py-2.5 text-xs text-muted-foreground">
          <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
          <span>You have read-only access to users. Contact an administrator for write permissions.</span>
        </div>
      )}

      {/* Search & Filter Bar */}
      <UserSearchFilters
        status={statusFilter}
        onStatusChange={handleStatusChange}
      />

      {/* Users Data Table */}
      <UsersTable
        data={data?.items ?? []}
        isLoading={query.isPending}
        isError={query.isError}
        errorMessage={query.error?.message}
        canEdit={canWriteUsers}
        onRetry={() => {
          void query.refetch()
        }}
        onEditUser={handleEditUser}
      />

      {/* Pagination */}
      {data && data.totalPages > 1 && (
        <Pagination
          page={data.page}
          totalPages={data.totalPages}
          onPageChange={setPage}
        />
      )}

      {/* Create / Edit User Modal */}
      <UserFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        user={editingUser}
      />
    </div>
  )
}

function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}) {
  return (
    <div className="flex items-center justify-end gap-3 text-sm text-muted-foreground">
      <span>
        Page {page} of {totalPages}
      </span>
      <div className="flex gap-2">
        <button
          disabled={page <= 1}
          onClick={() => {
            onPageChange(page - 1)
          }}
          className="rounded-full border border-border/60 px-4 py-1.5 text-xs font-medium transition-colors hover:bg-muted/40 disabled:pointer-events-none disabled:opacity-40"
        >
          Previous
        </button>
        <button
          disabled={page >= totalPages}
          onClick={() => {
            onPageChange(page + 1)
          }}
          className="rounded-full border border-border/60 px-4 py-1.5 text-xs font-medium transition-colors hover:bg-muted/40 disabled:pointer-events-none disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  )
}

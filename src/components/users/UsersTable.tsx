'use client'

import { MoreHorizontal, SearchX, RotateCcw, SquarePen, RefreshCw, Eye } from 'lucide-react'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { type User, type UserStatus } from '@/types'

interface UsersTableProps {
  data: User[]
  isLoading: boolean
  isError: boolean
  errorMessage?: string
  canEdit?: boolean
  onRetry: () => void
  onEditUser: (user: User) => void
}

const STATUS_BADGE_VARIANT: Record<UserStatus, 'default' | 'secondary' | 'destructive'> = {
  active: 'default',
  inactive: 'secondary',
  suspended: 'destructive',
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 0) {
    return ''
  }
  if (parts.length === 1) {
    return parts[0].substring(0, 1).toUpperCase()
  }
  return `${parts[0].substring(0, 1)}${parts[parts.length - 1].substring(0, 1)}`.toUpperCase()
}

function formatDate(value?: string): string {
  if (!value) {
    return '—'
  }
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function UsersTable({
  data,
  isLoading,
  isError,
  errorMessage,
  canEdit = true,
  onRetry,
  onEditUser,
}: UsersTableProps) {
  const bodyContent = (() => {
    if (isLoading) {
      return Array.from({ length: 5 }).map((_, index) => {
        return (
          <TableRow key={`skeleton-${index}`}>
            <TableCell colSpan={6}>
              <Skeleton className="h-10 w-full rounded-xl" />
            </TableCell>
          </TableRow>
        )
      })
    }

    if (isError) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="h-64 text-center">
            <div className="flex flex-col items-center justify-center space-y-3">
              <SearchX className="h-16 w-16 text-muted" />
              <h3 className="text-lg font-medium">Failed to load users</h3>
              <p className="text-sm text-muted-foreground">{errorMessage ?? 'Something went wrong'}</p>
              <Button variant="outline" onClick={onRetry} className="mt-2 rounded-full px-5 text-xs">
                <RefreshCw className="mr-2 h-4 w-4" />
                Retry
              </Button>
            </div>
          </TableCell>
        </TableRow>
      )
    }

    if (data.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={6} className="h-64 text-center">
            <div className="flex flex-col items-center justify-center space-y-3">
              <SearchX className="h-16 w-16 text-muted" />
              <h3 className="text-lg font-medium">No users found</h3>
              <p className="text-sm text-muted-foreground">Try adjusting your filters or add a new user</p>
              <Button variant="outline" onClick={onRetry} className="mt-2 rounded-full px-5 text-xs">
                <RotateCcw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
            </div>
          </TableCell>
        </TableRow>
      )
    }

    return data.map((user, index) => {
      return (
        <TableRow
          key={user._id}
          className={cn('group hover:bg-muted/30 transition-colors duration-150 animate-fade-in-up')}
          style={{ animationDelay: `${index * 35}ms` }}
        >
          <TableCell>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/25 to-primary/5 border border-primary/20 flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110">
                <span className="text-xs font-bold text-primary font-mono">{getInitials(user.fullName)}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                  {user.fullName}
                </span>
                <span className="text-xs text-muted-foreground">{user.email}</span>
              </div>
            </div>
          </TableCell>
          <TableCell>
            <Badge variant="outline" className="rounded-full text-xs">
              {user.roleId?.name ?? '—'}
            </Badge>
          </TableCell>
          <TableCell>
            <Badge variant={STATUS_BADGE_VARIANT[user.status]} className="capitalize rounded-full text-xs">
              {user.status}
            </Badge>
          </TableCell>
          <TableCell className="text-xs text-muted-foreground tabular-nums">
            {formatDate(user.lastLoginAt)}
          </TableCell>
          <TableCell className="text-xs text-muted-foreground tabular-nums">
            {formatDate(user.createdAt)}
          </TableCell>
          <TableCell
            onClick={(e) => {
              e.stopPropagation()
            }}
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0 rounded-full hover:bg-background/80">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-xl">
                {canEdit ? (
                  <DropdownMenuItem
                    onClick={() => {
                      onEditUser(user)
                    }}
                  >
                    <SquarePen className="mr-2 h-4 w-4" /> Edit User
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                    <Eye className="mr-2 h-4 w-4" /> Read-only mode
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </TableCell>
        </TableRow>
      )
    })
  })()

  return (
    <div className="rounded-2xl border border-border/50 overflow-hidden backdrop-blur-xl bg-card/80 animate-fade-in-up stagger-2">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">User</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Role</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Last Login</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Created</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>{bodyContent}</TableBody>
      </Table>
    </div>
  )
}

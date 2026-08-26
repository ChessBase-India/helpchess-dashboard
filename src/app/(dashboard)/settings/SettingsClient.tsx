'use client'

import {
  User as UserIcon,
  Shield,
  Activity,
  CheckCircle2,
  AlertCircle,
  Clock,
  Calendar,
  Mail,
  KeyRound,
  Server,
  RefreshCw,
} from 'lucide-react'

import { useMeQuery, useHealthzQuery } from '@/hooks/use-auth'
import { formatPermissionName, ADMIN_ROLE_CODE } from '@/lib/roles'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

function getInitials(name?: string): string {
  if (!name) {
    return 'U'
  }
  const parts = name.trim().split(/\s+/)
  if (parts.length === 0) {
    return 'U'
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
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function SettingsClient() {
  const meQuery = useMeQuery()
  const healthzQuery = useHealthzQuery()

  const user = meQuery.data
  const role = user?.roleId
  const permissions = role?.permissions ?? []
  const isAdmin = role?.code === ADMIN_ROLE_CODE

  const isHealthOk = healthzQuery.data?.status === 'success'

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">Account & System Settings</h1>
        <p className="text-sm text-muted-foreground">
          View your profile details, assigned role permissions, and backend system health.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Card */}
        <Card className="rounded-2xl border-border/50 bg-card/80 backdrop-blur-xl shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                  <UserIcon className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold">User Profile</CardTitle>
                  <CardDescription className="text-xs">Your personal account information</CardDescription>
                </div>
              </div>
              {user && (
                <Badge
                  variant={
                    user.status === 'active'
                      ? 'default'
                      : user.status === 'inactive'
                        ? 'secondary'
                        : 'destructive'
                  }
                  className="capitalize rounded-full text-xs"
                >
                  {user.status}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {meQuery.isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-12 w-full rounded-xl" />
                <Skeleton className="h-8 w-full rounded-xl" />
                <Skeleton className="h-8 w-full rounded-xl" />
              </div>
            ) : meQuery.isError ? (
              <div className="flex items-center gap-2 text-sm text-destructive py-4">
                <AlertCircle className="h-4 w-4" />
                <span>Failed to load profile details: {meQuery.error.message}</span>
              </div>
            ) : user ? (
              <>
                <div className="flex items-center gap-4 p-3 rounded-xl bg-muted/40 border border-border/40">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/25 to-primary/5 border border-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-primary font-mono">
                      {getInitials(user.fullName)}
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="font-semibold text-sm truncate">{user.fullName}</span>
                    <span className="text-xs text-muted-foreground truncate">{user.email}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-muted/20 border border-border/30 space-y-1">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Mail className="h-3.5 w-3.5" />
                      <span>Email</span>
                    </div>
                    <p className="font-medium truncate">{user.email}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-muted/20 border border-border/30 space-y-1">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Last Login</span>
                    </div>
                    <p className="font-medium">{formatDate(user.lastLoginAt)}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-muted/20 border border-border/30 space-y-1 col-span-2">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Account Created</span>
                    </div>
                    <p className="font-medium">{formatDate(user.createdAt)}</p>
                  </div>
                </div>
              </>
            ) : null}
          </CardContent>
        </Card>

        {/* Roles & Permissions Card */}
        <Card className="rounded-2xl border-border/50 bg-card/80 backdrop-blur-xl shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold">Role & Permissions</CardTitle>
                  <CardDescription className="text-xs">Security and resource access levels</CardDescription>
                </div>
              </div>
              {role && (
                <Badge variant="outline" className="rounded-full text-xs font-mono font-medium">
                  {role.code}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {meQuery.isLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-10 w-full rounded-xl" />
                <Skeleton className="h-16 w-full rounded-xl" />
              </div>
            ) : role ? (
              <>
                <div className="p-3 rounded-xl bg-muted/40 border border-border/40 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Assigned Role</span>
                    {isAdmin && (
                      <Badge className="bg-primary/90 text-primary-foreground text-[10px] rounded-full px-2 py-0">
                        Superuser / Bypass Checks
                      </Badge>
                    )}
                  </div>
                  <p className="font-semibold text-sm">{role.name}</p>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                    <KeyRound className="h-3.5 w-3.5" />
                    Assigned Permissions
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {isAdmin ? (
                      <Badge variant="secondary" className="rounded-full text-xs font-medium bg-primary/10 text-primary border-primary/20">
                        All Permissions (Admin)
                      </Badge>
                    ) : permissions.length === 0 ? (
                      <span className="text-xs text-muted-foreground">No explicit permissions granted</span>
                    ) : (
                      permissions.map((perm) => {
                        return (
                          <Badge
                            key={perm}
                            variant="secondary"
                            className="rounded-full text-xs font-medium"
                          >
                            {formatPermissionName(perm)}
                          </Badge>
                        )
                      })
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-xs text-muted-foreground py-3">No role data available</div>
            )}
          </CardContent>
        </Card>

        {/* Backend System Health Card */}
        <Card className="rounded-2xl border-border/50 bg-card/80 backdrop-blur-xl shadow-sm md:col-span-2">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                  <Server className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-base font-semibold">Backend API & System Health</CardTitle>
                  <CardDescription className="text-xs">Live connectivity status to HelpChess API server</CardDescription>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  void healthzQuery.refetch()
                }}
                disabled={healthzQuery.isFetching}
                className="h-8 rounded-full px-3 text-xs"
              >
                <RefreshCw className={`mr-1.5 h-3.5 w-3.5 ${healthzQuery.isFetching ? 'animate-spin' : ''}`} />
                Check Now
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-muted/30 border border-border/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Health Endpoint</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {healthzQuery.isLoading ? (
                    <span className="text-muted-foreground">Checking…</span>
                  ) : isHealthOk ? (
                    <span className="flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                      Healthy (200 OK)
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 font-semibold text-destructive">
                      <AlertCircle className="h-3.5 w-3.5" />
                      Disconnected
                    </span>
                  )}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-muted/30 border border-border/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Server className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">API Base</span>
                </div>
                <span className="font-mono font-medium truncate max-w-[160px]" title={process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001'}>
                  {process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001'}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-muted/30 border border-border/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Auth Architecture</span>
                </div>
                <span className="font-medium">JWT Cookies + Signed Sessions</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

'use client'

import { useEffect } from 'react'

import { useAuthStore } from '@/stores/useAuthStore'
import {
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar'
import { AppSidebar } from './Sidebar'
import { TopBar } from './TopBar'
import type { SessionUser } from '@/types'

interface DashboardShellProps {
  children: React.ReactNode
  user: SessionUser | null
}

export function DashboardShell({ children, user }: DashboardShellProps) {
  const setUser = useAuthStore((s) => s.setUser)

  // Hydrate auth store from server-decoded session
  useEffect(() => {
    if (user) {
      setUser(user)
    }
  }, [user, setUser])

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <TopBar />
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}

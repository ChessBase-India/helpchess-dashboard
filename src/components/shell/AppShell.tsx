'use client'

import { useEffect } from 'react'
import { AppShell as MantineAppShell } from '@mantine/core'
import { useUIStore } from '@/stores/useUIStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { TopBar } from './TopBar'
import { Sidebar } from './Sidebar'
import type { SessionUser } from '@/types'

interface DashboardShellProps {
  children: React.ReactNode
  user: SessionUser | null
}

export function DashboardShell({ children, user }: DashboardShellProps) {
  const mobileNavOpen = useUIStore((s) => s.mobileNavOpen)
  const setMobileNavOpen = useUIStore((s) => s.setMobileNavOpen)
  const setUser = useAuthStore((s) => s.setUser)

  // Hydrate auth store from server-decoded session
  useEffect(() => {
    if (user) setUser(user)
  }, [user, setUser])

  return (
    <MantineAppShell
      header={{ height: 60 }}
      navbar={{
        width: 220,
        breakpoint: 'sm',
        collapsed: { mobile: !mobileNavOpen },
      }}
      padding="md"
    >
      <TopBar />
      <Sidebar />
      <MantineAppShell.Main>{children}</MantineAppShell.Main>
    </MantineAppShell>
  )
}

'use client'

import { useRouter } from 'next/navigation'
import { AppShell, Avatar, Box, Divider, Group, Stack, Text, UnstyledButton } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { NAV_ITEMS } from '@/lib/navigation'
import { useAuthStore } from '@/stores/useAuthStore'
import { useUIStore } from '@/stores/useUIStore'
import { NavItem } from './NavItem'

export function Sidebar() {
  const router = useRouter()
  const user = useAuthStore((s) => s.user)
  const clearUser = useAuthStore((s) => s.clearUser)
  const setMobileNavOpen = useUIStore((s) => s.setMobileNavOpen)

  function closeNav() {
    setMobileNavOpen(false)
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    clearUser()
    notifications.show({ color: 'green', message: 'Signed out successfully' })
    router.push('/login')
  }

  return (
    <AppShell.Navbar p="sm">
      <AppShell.Section grow>
        <Stack gap={4}>
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.href} item={item} onClick={closeNav} />
          ))}
        </Stack>
      </AppShell.Section>

      <AppShell.Section>
        <Divider mb="sm" />
        <UnstyledButton
          onClick={handleLogout}
          w="100%"
          style={{ borderRadius: 'var(--mantine-radius-md)' }}
          p="xs"
        >
          <Group gap="sm">
            <Avatar
              size={32}
              radius="xl"
              color="brand"
              name={user?.name ?? 'U'}
            />
            <Box style={{ flex: 1, overflow: 'hidden' }}>
              <Text size="sm" fw={500} truncate>
                {user?.name ?? 'User'}
              </Text>
              <Text size="xs" c="dimmed" truncate>
                {user?.email ?? ''}
              </Text>
            </Box>
          </Group>
        </UnstyledButton>
      </AppShell.Section>
    </AppShell.Navbar>
  )
}

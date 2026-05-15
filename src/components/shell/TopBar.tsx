'use client'

import { AppShell, Burger, Group, Text } from '@mantine/core'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { useUIStore } from '@/stores/useUIStore'

export function TopBar() {
  const mobileNavOpen = useUIStore((s) => s.mobileNavOpen)
  const toggleMobileNav = useUIStore((s) => s.toggleMobileNav)

  return (
    <AppShell.Header>
      <Group h="100%" px="md" justify="space-between">
        <Group gap="sm">
          <Burger
            opened={mobileNavOpen}
            onClick={toggleMobileNav}
            hiddenFrom="sm"
            size="sm"
            aria-label="Toggle navigation"
          />
          <Text fw={700} size="lg" c="brand">
            HelpChess
          </Text>
        </Group>

        <Group gap="xs">
          <ThemeToggle />
        </Group>
      </Group>
    </AppShell.Header>
  )
}

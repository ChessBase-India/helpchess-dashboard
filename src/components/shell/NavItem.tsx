'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NavLink, Tooltip } from '@mantine/core'
import type { NavItem } from '@/types'

interface NavItemProps {
  item: NavItem
  collapsed?: boolean
  onClick?: () => void
}

export function NavItem({ item, collapsed, onClick }: NavItemProps) {
  const pathname = usePathname()
  const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
  const Icon = item.icon

  if (collapsed) {
    return (
      <Tooltip label={item.label} position="right" withArrow>
        <NavLink
          component={Link}
          href={item.href}
          active={isActive}
          leftSection={<Icon size={18} stroke={1.5} />}
          onClick={onClick}
          style={{ borderRadius: 'var(--mantine-radius-md)' }}
        />
      </Tooltip>
    )
  }

  return (
    <NavLink
      component={Link}
      href={item.href}
      label={item.label}
      active={isActive}
      leftSection={<Icon size={18} stroke={1.5} />}
      onClick={onClick}
      style={{ borderRadius: 'var(--mantine-radius-md)' }}
    />
  )
}

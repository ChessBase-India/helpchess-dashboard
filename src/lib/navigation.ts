import {
  IconChecklist,
  IconLayoutKanban,
  IconUsers,
  IconSettings,
} from '@tabler/icons-react'
import type { NavItem } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Tasks', href: '/tasks', icon: IconChecklist },
  { label: 'Board', href: '/board', icon: IconLayoutKanban },
  { label: 'Team', href: '/team', icon: IconUsers },
  { label: 'Settings', href: '/settings', icon: IconSettings },
]

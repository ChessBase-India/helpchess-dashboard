import {
  LayoutDashboard,
  HandCoins,
  Users,
  UserCog,
  Settings,
} from 'lucide-react'

import type { NavItem } from '@/types'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Donations', href: '/donations', icon: HandCoins },
  { label: 'Donors', href: '/donors', icon: Users },
  { label: 'Users', href: '/users', icon: UserCog },
  { label: 'Settings', href: '/settings', icon: Settings },
]

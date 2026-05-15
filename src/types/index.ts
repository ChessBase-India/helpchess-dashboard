import type { FC } from 'react'
import type { Icon } from '@tabler/icons-react'

export interface NavItem {
  label: string
  href: string
  icon: Icon
}

export interface SessionUser {
  id: string
  email: string
  name: string
}

export interface SessionPayload {
  user: SessionUser
  exp: number
}

import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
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

export interface RoleOption {
  id: string
  name: string
}

export const ADMIN_ROLE_CODE = 'admin'

export const PERMISSIONS = {
  usersRead: 'users.read',
  usersWrite: 'users.write',
  notes: 'notes',
  viewer: 'viewer',
} as const

export function formatPermissionName(permission: string): string {
  switch (permission) {
    case 'users.read': {
      return 'Read Users'
    }
    case 'users.write': {
      return 'Manage Users'
    }
    case 'notes': {
      return 'Manage Notes'
    }
    case 'viewer': {
      return 'Viewer'
    }
    default: {
      return permission
    }
  }
}

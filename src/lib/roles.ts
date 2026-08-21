export interface RoleOption {
  id: string
  name: string
}

// Temporary: roles are configured via NEXT_PUBLIC_USER_ROLES until the backend
// exposes a GET /v1/roles endpoint.
export const ROLE_OPTIONS: RoleOption[] = (() => {
  try {
    const raw = process.env.NEXT_PUBLIC_USER_ROLES
    if (!raw) {
      return []
    }
    const parsed = JSON.parse(raw) as RoleOption[]
    return parsed.filter((r) => r.id && r.name)
  } catch {
    return []
  }
})()

export function getRoleName(roleId: string): string | undefined {
  return ROLE_OPTIONS.find((r) => r.id === roleId)?.name
}

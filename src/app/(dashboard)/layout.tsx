import { cookies } from 'next/headers'
import { SESSION_COOKIE, decodeSession } from '@/lib/auth'
import { DashboardShell } from '@/components/shell/AppShell'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const raw = cookieStore.get(SESSION_COOKIE)?.value
  const payload = raw ? await decodeSession(raw) : null
  const user = payload?.user ?? null

  return <DashboardShell user={user}>{children}</DashboardShell>
}

import { UsersClient } from './UsersClient'

export const metadata = { title: 'Users — HelpChess' }

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Users</h2>
      </div>
      <UsersClient />
    </div>
  )
}

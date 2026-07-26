import { DonorsClient } from './DonorsClient'

export const metadata = { title: 'Donors — HelpChess' }

export default function DonorsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Donors</h2>
      </div>
      <DonorsClient />
    </div>
  )
}

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const metadata = { title: 'Donations — HelpChess' }

export default function DonationsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Donations</h2>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Search and manage donations here.
          </CardTitle>
        </CardHeader>
        <CardContent />
      </Card>
    </div>
  )
}

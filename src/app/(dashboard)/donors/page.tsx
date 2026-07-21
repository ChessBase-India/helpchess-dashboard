import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const metadata = { title: 'Donors — HelpChess' }

export default function DonorsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Donors</h2>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Donor profiles and history will appear here.
          </CardTitle>
        </CardHeader>
        <CardContent />
      </Card>
    </div>
  )
}

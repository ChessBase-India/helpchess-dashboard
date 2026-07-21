import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const metadata = { title: 'Dashboard — HelpChess' }

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Overview and key metrics will appear here.
          </CardTitle>
        </CardHeader>
        <CardContent />
      </Card>
    </div>
  )
}

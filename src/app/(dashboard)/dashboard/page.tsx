import type { Metadata } from 'next';

import { DashboardClient } from '@/components/dashboard/DashboardClient';

export const metadata: Metadata = { title: 'Dashboard — HelpChess' };

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview and key metrics for HelpChess.
        </p>
      </div>
      <DashboardClient />
    </div>
  );
}

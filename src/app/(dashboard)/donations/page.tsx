import type { Metadata } from 'next';

import { DonationsClient } from './DonationsClient';

export const metadata: Metadata = {
  title: 'Donations — HelpChess',
};

export default function DonationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Donations</h1>
        <p className="text-muted-foreground">
          Search, view, and manage all donations.
        </p>
      </div>
      <DonationsClient />
    </div>
  );
}

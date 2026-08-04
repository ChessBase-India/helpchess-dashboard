'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { StatusBadge } from '@/components/donations/StatusBadge';
import { type Donation } from '@/types';

interface RecentDonation extends Donation {
  donorName: string;
}

interface RecentDonationsCardProps {
  donations: RecentDonation[];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) {
    return '';
  }
  if (parts.length === 1) {
    return parts[0].substring(0, 1).toUpperCase();
  }
  const first = parts[0];
  const last = parts[parts.length - 1];
  return `${first.substring(0, 1)}${last.substring(0, 1)}`.toUpperCase();
}

export function RecentDonationsCard({ donations }: RecentDonationsCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card className="backdrop-blur-xl bg-card/80 border border-border/50 rounded-2xl">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold">Recent Donations</CardTitle>
        <Link href="/donations" className="group text-sm font-medium text-primary hover:text-primary/80 flex items-center gap-1.5 transition-all duration-300">
          <span>View all</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1" />
        </Link>
      </CardHeader>
      <CardContent>
        {donations.length === 0 ? (
          <div className="text-center py-6 text-sm text-muted-foreground">
            No donations yet
          </div>
        ) : (
          <div className="flex flex-col">
            {donations.map((donation, i) => (
              <div key={donation._id} className="group">
                <div 
                  className="flex items-center gap-4 py-3 px-3 rounded-xl hover:bg-muted/40 transition-colors duration-150 animate-fade-in-up"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shrink-0">
                    <span className="text-xs font-semibold text-primary">{getInitials(donation.donorName)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{donation.donorName}</p>
                    <p className="text-xs text-muted-foreground font-mono">{donation.donationNumber}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold tabular-nums">{formatCurrency(donation.amount)}</p>
                    <StatusBadge status={donation.status} />
                  </div>
                </div>
                {i < donations.length - 1 && (
                  <Separator className="my-1" />
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

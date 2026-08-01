'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

import { useDonationsStore } from '@/stores/useDonationsStore';
import { DonationSearchFilters } from '@/components/donations/DonationSearchFilters';
import { DonationsTable } from '@/components/donations/DonationsTable';
import { AddDonationDialog } from '@/components/donations/AddDonationDialog';
import { Button } from '@/components/ui/button';

export function DonationsClient() {
  const [dialogOpen, setDialogOpen] = useState(false);
  
  const filteredDonations = useDonationsStore((state) => { return state.filteredDonations; });
  const donations = useDonationsStore((state) => { return state.donations; });

  const filtered = filteredDonations();
  const totalFiltered = filtered.length;
  const totalAll = donations.length;
  
  const totalAmount = filtered.reduce((sum, row) => {
    return sum + row.amount;
  }, 0);

  const formattedAmount = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(totalAmount);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            Showing {totalFiltered} of {totalAll} donations &middot; Total: {formattedAmount}
          </p>
        </div>
        <Button
          onClick={() => { setDialogOpen(true); }}
          className="group rounded-full px-5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97]"
        >
          <Plus className="mr-1.5 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:rotate-90 group-hover:scale-110" />
          <span>Add Donation</span>
        </Button>
      </div>

      <DonationSearchFilters />

      <DonationsTable data={filtered} />

      <AddDonationDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}

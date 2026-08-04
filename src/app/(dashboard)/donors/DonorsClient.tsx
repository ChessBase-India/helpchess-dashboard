'use client';

import { useState } from 'react';
import { UserPlus } from 'lucide-react';

import { useDonationsStore } from '@/stores/useDonationsStore';
import { DonorStatsCards } from '@/components/donors/DonorStatsCards';
import { DonorSearchFilters } from '@/components/donors/DonorSearchFilters';
import { DonorsTable } from '@/components/donors/DonorsTable';
import { DonorDetailsSheet } from '@/components/donors/DonorDetailsSheet';
import { AddDonorModal } from '@/components/donors/AddDonorModal';
import { AddDonationDialog } from '@/components/donations/AddDonationDialog';
import { Button } from '@/components/ui/button';
import { type Donor } from '@/types';

export function DonorsClient() {
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [addDonorModalOpen, setAddDonorModalOpen] = useState(false);
  const [addDonationDialogOpen, setAddDonationDialogOpen] = useState(false);

  const filteredDonors = useDonationsStore((state) => { return state.filteredDonors; });
  const donors = useDonationsStore((state) => { return state.donors; });

  const filtered = filteredDonors();
  const totalFiltered = filtered.length;
  const totalAll = donors.length;

  const totalRaisedSum = donors.reduce((sum, d) => { return sum + d.totalDonationAmount; }, 0);
  const websiteDonorsCount = donors.filter((d) => { return d.source === 'website'; }).length;
  const manualDonorsCount = donors.filter((d) => { return d.source === 'manual'; }).length;

  const handleSelectDonor = (donor: Donor) => {
    setSelectedDonor(donor);
    setSheetOpen(true);
  };

  const handleAddDonationForDonor = (_donor: Donor) => {
    setAddDonationDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header & Primary CTA */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            Showing {totalFiltered} of {totalAll} registered donor profiles
          </p>
        </div>
        <Button
          onClick={() => { setAddDonorModalOpen(true); }}
          className="group rounded-full px-5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97]"
        >
          <UserPlus className="mr-1.5 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110" />
          <span>Add New Donor</span>
        </Button>
      </div>

      {/* Summary Stats Cards */}
      <DonorStatsCards
        totalDonors={totalAll}
        totalRaised={totalRaisedSum}
        websiteDonorsCount={websiteDonorsCount}
        manualDonorsCount={manualDonorsCount}
      />

      {/* Search & Filter Bar */}
      <DonorSearchFilters />

      {/* Donors Data Table */}
      <DonorsTable
        data={filtered}
        onSelectDonor={handleSelectDonor}
        onAddDonationForDonor={handleAddDonationForDonor}
      />

      {/* Slide-over Profile Sheet */}
      <DonorDetailsSheet
        donor={selectedDonor}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
      />

      {/* Add New Donor Modal */}
      <AddDonorModal
        open={addDonorModalOpen}
        onOpenChange={setAddDonorModalOpen}
      />

      {/* Add Donation Modal */}
      <AddDonationDialog
        open={addDonationDialogOpen}
        onOpenChange={setAddDonationDialogOpen}
      />
    </div>
  );
}

'use client';

import { useDonationsStore } from '@/stores/useDonationsStore';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { RecentDonationsCard } from '@/components/dashboard/RecentDonationsCard';

export function DashboardClient() {
  const donations = useDonationsStore((state) => state.donations);
  const getDonorById = useDonationsStore((state) => state.getDonorById);

  const totalDonations = donations.length;
  const totalAmount = donations
    .filter((d) => d.status === 'completed')
    .reduce((sum, d) => sum + d.amount, 0);
  
  const uniqueDonors = new Set(donations.map((d) => d.donorId)).size;

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const thisMonthDonations = donations.filter((d) => {
    const dDate = new Date(d.date);
    return dDate.getMonth() === currentMonth && dDate.getFullYear() === currentYear;
  });

  const thisMonthCount = thisMonthDonations.length;
  const thisMonthAmount = thisMonthDonations
    .filter((d) => d.status === 'completed')
    .reduce((sum, d) => sum + d.amount, 0);

  const recentDonations = [...donations]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)
    .map((d) => {
      const donor = getDonorById(d.donorId);
      return {
        ...d,
        donorName: donor ? donor.fullName : 'Unknown Donor',
      };
    });

  return (
    <div className="space-y-8">
      <StatsCards
        totalDonations={totalDonations}
        totalAmount={totalAmount}
        uniqueDonors={uniqueDonors}
        thisMonthCount={thisMonthCount}
        thisMonthAmount={thisMonthAmount}
      />
      <RecentDonationsCard donations={recentDonations} />
    </div>
  );
}

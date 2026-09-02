'use client';

import { create } from 'zustand';

import type { Donation, Donor, Drive, DonationFilters, DonorFilters, DonationRow } from '@/types';
import { MOCK_DONATIONS, MOCK_DONORS, MOCK_DRIVES } from '@/lib/mock-data';

interface DonationsState {
  donations: Donation[];
  donors: Donor[];
  drives: Drive[];
  filters: DonationFilters;
  donorFilters: DonorFilters;

  filteredDonations: () => DonationRow[];
  filteredDonors: () => Donor[];
  getDonorById: (id: string) => Donor | undefined;
  getDonationsByDonorId: (donorId: string) => DonationRow[];

  setFilters: (filters: Partial<DonationFilters>) => void;
  resetFilters: () => void;
  setDonorFilters: (filters: Partial<DonorFilters>) => void;
  resetDonorFilters: () => void;
  addDonation: (data: Omit<Donation, '_id' | 'donationNumber' | 'createdAt' | 'updatedAt'>) => void;
  addDonor: (data: Omit<Donor, '_id' | 'donorCode' | 'createdAt' | 'updatedAt' | 'totalDonationAmount' | 'totalDonationCount' | 'firstDonationAt' | 'lastDonationAt'>) => string;
}

const defaultFilters: DonationFilters = {
  query: '',
  dateFrom: null,
  dateTo: null,
  status: 'all',
  paymentMethod: 'all',
  source: 'all',
  driveId: 'all',
};

const defaultDonorFilters: DonorFilters = {
  query: '',
  source: 'all',
  tag: 'all',
  sortBy: 'amount_desc',
};

export const useDonationsStore = create<DonationsState>((set, get) => {
  return {
    donations: MOCK_DONATIONS,
    donors: MOCK_DONORS,
    drives: MOCK_DRIVES,
    filters: defaultFilters,
    donorFilters: defaultDonorFilters,

    filteredDonors: () => {
      const { donors, donorFilters } = get();
      let result = [...donors];

      if (donorFilters.query) {
        const q = donorFilters.query.toLowerCase();
        result = result.filter((d) => {
          const fullName = `${d.firstName} ${d.lastName}`.toLowerCase();
          const city = d.address?.city?.toLowerCase() || '';
          const state = d.address?.state?.toLowerCase() || '';
          const pan = d.panNumber?.toLowerCase() || '';
          return d.donorCode.toLowerCase().includes(q) ||
            fullName.includes(q) ||
            d.email.toLowerCase().includes(q) ||
            d.phone.toLowerCase().includes(q) ||
            city.includes(q) ||
            state.includes(q) ||
            pan.includes(q);
        });
      }

      if (donorFilters.source !== 'all') {
        result = result.filter((d) => { return d.source === donorFilters.source; });
      }

      if (donorFilters.tag !== 'all') {
        result = result.filter((d) => { return d.tags.includes(donorFilters.tag); });
      }

      switch (donorFilters.sortBy) {
        case 'amount_desc':
          result.sort((a, b) => { return b.totalDonationAmount - a.totalDonationAmount; });
          break;
        case 'amount_asc':
          result.sort((a, b) => { return a.totalDonationAmount - b.totalDonationAmount; });
          break;
        case 'count_desc':
          result.sort((a, b) => { return b.totalDonationCount - a.totalDonationCount; });
          break;
        case 'recent':
          result.sort((a, b) => {
            const timeA = a.lastDonationAt ? new Date(a.lastDonationAt).getTime() : 0;
            const timeB = b.lastDonationAt ? new Date(b.lastDonationAt).getTime() : 0;
            return timeB - timeA;
          });
          break;
        case 'name_asc':
          result.sort((a, b) => { return a.firstName.localeCompare(b.firstName); });
          break;
      }

      return result;
    },

    getDonationsByDonorId: (donorId: string) => {
      const { donations, donors, drives } = get();
      const donor = donors.find((d) => { return d._id === donorId; });
      const donorName = donor ? `${donor.firstName} ${donor.lastName}`.trim() : 'Unknown Donor';
      const donorEmail = donor?.email || '';

      return donations
        .filter((donation) => { return donation.donorId === donorId; })
        .map((donation) => {
          const drive = drives.find((d) => { return d._id === donation.driveId; });
          return {
            ...donation,
            donorName,
            donorEmail,
            driveTitle: drive?.title || 'Unknown Drive',
          } as DonationRow;
        })
        .sort((a, b) => { return new Date(b.date).getTime() - new Date(a.date).getTime(); });
    },

    filteredDonations: () => {
      const { donations, donors, drives, filters } = get();

      let result = donations.map((donation) => {
        const donor = donors.find((d) => d._id === donation.donorId);
        const drive = drives.find((d) => d._id === donation.driveId);

        return {
          ...donation,
          donorName: donor ? `${donor.firstName} ${donor.lastName}`.trim() : 'Unknown Donor',
          donorEmail: donor?.email || '',
          driveTitle: drive?.title || 'Unknown Drive',
        } as DonationRow;
      });

      if (filters.query) {
        const lowerQuery = filters.query.toLowerCase();
        result = result.filter((row) => {
          return (
            row.donationNumber.toLowerCase().includes(lowerQuery) ||
            row.donorName.toLowerCase().includes(lowerQuery) ||
            row.donorEmail.toLowerCase().includes(lowerQuery)
          );
        });
      }

      if (filters.dateFrom) {
        const fromDate = new Date(filters.dateFrom).getTime();
        result = result.filter((row) => {
          return new Date(row.date).getTime() >= fromDate;
        });
      }

      if (filters.dateTo) {
        const toDate = new Date(filters.dateTo);
        toDate.setHours(23, 59, 59, 999);
        const toTime = toDate.getTime();
        result = result.filter((row) => {
          return new Date(row.date).getTime() <= toTime;
        });
      }

      if (filters.status && filters.status !== 'all') {
        result = result.filter((row) => {
          return row.status === filters.status;
        });
      }

      if (filters.paymentMethod && filters.paymentMethod !== 'all') {
        result = result.filter((row) => {
          return row.paymentMethod === filters.paymentMethod;
        });
      }

      if (filters.source && filters.source !== 'all') {
        result = result.filter((row) => {
          return row.source === filters.source;
        });
      }

      if (filters.driveId && filters.driveId !== 'all') {
        result = result.filter((row) => {
          return row.driveId === filters.driveId;
        });
      }

      result.sort((a, b) => {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });

      return result;
    },

    getDonorById: (id: string) => {
      return get().donors.find((d) => {
        return d._id === id;
      });
    },

    setFilters: (newFilters: Partial<DonationFilters>) => {
      set((state) => {
        return {
          filters: { ...state.filters, ...newFilters },
        };
      });
    },

    resetFilters: () => {
      set({ filters: defaultFilters });
    },

    setDonorFilters: (newFilters: Partial<DonorFilters>) => {
      set((state) => {
        return {
          donorFilters: { ...state.donorFilters, ...newFilters },
        };
      });
    },

    resetDonorFilters: () => {
      set({ donorFilters: defaultDonorFilters });
    },

    addDonation: (data) => {
      set((state) => {
        const newId = `donation_${state.donations.length + 1}`;
        let maxDonNum = 0;
        for (const d of state.donations) {
          const numStr = d.donationNumber.replace('DON-', '');
          const num = parseInt(numStr, 10);
          if (!isNaN(num) && num > maxDonNum) {
            maxDonNum = num;
          }
        }
        const nextNum = maxDonNum + 1;
        const donationNumber = `DON-${nextNum.toString().padStart(4, '0')}`;
        const now = new Date().toISOString();

        const newDonation: Donation = {
          ...data,
          _id: newId,
          donationNumber,
          createdAt: now,
          updatedAt: now,
        };

        const updatedDonors = state.donors.map((donor) => {
          if (donor._id !== data.donorId) {
            return donor;
          }
          const isCompleted = data.status === 'completed';
          const donationAmount = isCompleted ? data.amount : 0;
          return {
            ...donor,
            totalDonationAmount: donor.totalDonationAmount + donationAmount,
            totalDonationCount: isCompleted ? donor.totalDonationCount + 1 : donor.totalDonationCount,
            firstDonationAt: donor.firstDonationAt || data.date,
            lastDonationAt: data.date,
            updatedAt: now,
          };
        });

        return {
          donations: [...state.donations, newDonation],
          donors: updatedDonors,
        };
      });
    },

    addDonor: (data) => {
      const newId = `donor_${(get().donors.length + 1).toString().padStart(2, '0')}`;
      let maxDonorNum = 0;
      for (const d of get().donors) {
        const numStr = d.donorCode.replace('DNR-', '');
        const num = parseInt(numStr, 10);
        if (!isNaN(num) && num > maxDonorNum) {
          maxDonorNum = num;
        }
      }
      const nextNum = maxDonorNum + 1;
      const donorCode = `DNR-${nextNum.toString().padStart(4, '0')}`;
      const now = new Date().toISOString();

      const newDonor: Donor = {
        ...data,
        _id: newId,
        donorCode,
        totalDonationAmount: 0,
        totalDonationCount: 0,
        firstDonationAt: undefined,
        lastDonationAt: undefined,
        createdAt: now,
        updatedAt: now,
      };

      set((state) => {
        return { donors: [...state.donors, newDonor] };
      });

      return newId;
    },
  };
});

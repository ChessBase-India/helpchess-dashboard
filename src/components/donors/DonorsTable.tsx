'use client';

import { MoreHorizontal, SearchX, RotateCcw, Eye, Plus } from 'lucide-react';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useDonationsStore } from '@/stores/useDonationsStore';
import { cn } from '@/lib/utils';
import { type Donor } from '@/types';

interface DonorsTableProps {
  data: Donor[];
  onSelectDonor: (donor: Donor) => void;
  onAddDonationForDonor?: (donor: Donor) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) {
    return '';
  }
  if (parts.length === 1) {
    return parts[0].substring(0, 1).toUpperCase();
  }
  return `${parts[0].substring(0, 1)}${parts[parts.length - 1].substring(0, 1)}`.toUpperCase();
}

export function DonorsTable({ data, onSelectDonor, onAddDonationForDonor }: DonorsTableProps) {
  const resetDonorFilters = useDonationsStore((state) => { return state.resetDonorFilters; });

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="rounded-2xl border border-border/50 overflow-hidden backdrop-blur-xl bg-card/80 animate-fade-in-up stagger-2">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Donor Code</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Donor</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Location</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">PAN / Tax ID</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Source</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground text-right">Total Raised</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground text-center">Gifts</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-64 text-center">
                <div className="flex flex-col items-center justify-center space-y-3">
                  <SearchX className="h-16 w-16 text-muted" />
                  <h3 className="text-lg font-medium">No donors found</h3>
                  <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
                  <Button variant="outline" onClick={() => { resetDonorFilters(); }} className="mt-2 rounded-full px-5 text-xs">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset Filters
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            data.map((donor, index) => {
              return (
                <TableRow
                  key={donor._id}
                  onClick={() => { onSelectDonor(donor); }}
                  className={cn('group cursor-pointer hover:bg-muted/30 transition-colors duration-150 animate-fade-in-up')}
                  style={{ animationDelay: `${index * 35}ms` }}
                >
                  <TableCell className="font-mono text-xs text-muted-foreground font-semibold">
                    {donor.donorCode}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/25 to-primary/5 border border-primary/20 flex items-center justify-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110">
                        <span className="text-xs font-bold text-primary font-mono">{getInitials(donor.fullName)}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">{donor.fullName}</span>
                        <span className="text-xs text-muted-foreground">{donor.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {donor.address ? `${donor.address.city}, ${donor.address.state}` : '—'}
                  </TableCell>
                  <TableCell>
                    {donor.panNumber ? (
                      <Badge variant="outline" className="font-mono text-[11px]">
                        {donor.panNumber}
                      </Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={donor.source === 'website' ? 'default' : 'secondary'} className="capitalize rounded-full text-xs">
                      {donor.source}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-bold tabular-nums text-foreground">
                    {formatAmount(donor.totalDonationAmount)}
                  </TableCell>
                  <TableCell className="text-center font-medium tabular-nums text-xs">
                    {donor.totalDonationCount}
                  </TableCell>
                  <TableCell onClick={(e) => { e.stopPropagation(); }}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0 rounded-full hover:bg-background/80">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuItem onClick={() => { onSelectDonor(donor); }}>
                          <Eye className="mr-2 h-4 w-4" /> View Profile
                        </DropdownMenuItem>
                        {onAddDonationForDonor && (
                          <DropdownMenuItem onClick={() => { onAddDonationForDonor(donor); }}>
                            <Plus className="mr-2 h-4 w-4" /> Add Donation
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}

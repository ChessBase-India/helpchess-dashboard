'use client';

import { MoreHorizontal, SearchX, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { StatusBadge } from './StatusBadge';
import { useDonationsStore } from '@/stores/useDonationsStore';
import { cn } from '@/lib/utils';
import { type DonationRow } from '@/types';

export function DonationsTable({ data }: { data: DonationRow[] }) {
  const resetFilters = useDonationsStore((state) => { return state.resetFilters; });

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
  };

  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(dateStr));
  };

  return (
    <div className="rounded-2xl border border-border/50 overflow-hidden backdrop-blur-xl bg-card/80">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Donation #</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Donor</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Drive</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground text-right">Amount</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Date</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Method</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Source</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</TableHead>
            <TableHead className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} className="h-64 text-center">
                <div className="flex flex-col items-center justify-center space-y-3">
                  <SearchX className="h-16 w-16 text-muted" />
                  <h3 className="text-lg font-medium">No donations found</h3>
                  <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
                  <Button variant="outline" onClick={() => { resetFilters(); }} className="mt-2 rounded-full px-5 text-xs">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset Filters
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ) : (
            data.map((row, index) => {
              return (
                <TableRow
                  key={row._id}
                  className={cn('hover:bg-muted/30 transition-colors duration-150 animate-fade-in-up')}
                  style={{ animationDelay: `${index * 40}ms` }}
                >
                  <TableCell className="font-mono text-xs text-muted-foreground">{row.donationNumber}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{row.donorName}</span>
                      <span className="text-xs text-muted-foreground">{row.donorEmail}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="rounded-full text-xs">
                      {row.driveTitle}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">{formatAmount(row.amount)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{formatDate(row.date)}</TableCell>
                  <TableCell className="text-sm capitalize">{row.paymentMethod.replace(/_/g, ' ')}</TableCell>
                  <TableCell>
                    <Badge
                      variant={row.source === 'manual' ? 'default' : row.source === 'webhook' ? 'outline' : 'secondary'}
                      className="capitalize rounded-full"
                    >
                      {row.source}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={row.status} />
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => { toast.info(`View details for donation ${row.donationNumber}`); }}>
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { toast.info(`Edit donation ${row.donationNumber}`); }}>
                          Edit
                        </DropdownMenuItem>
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

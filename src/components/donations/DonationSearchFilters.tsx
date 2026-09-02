'use client';

import { Search, CalendarDays, RotateCcw } from 'lucide-react';

import { useDonationsStore } from '@/stores/useDonationsStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { type PaymentMethod, type DonationSource, type DonationStatus } from '@/types';

export function DonationSearchFilters() {
  const filters = useDonationsStore((state) => { return state.filters; });
  const setFilters = useDonationsStore((state) => { return state.setFilters; });
  const resetFilters = useDonationsStore((state) => { return state.resetFilters; });
  const drives = useDonationsStore((state) => { return state.drives; });

  const hasActiveFilters = Boolean(
    filters.query ||
      filters.dateFrom ||
      filters.dateTo ||
      (filters.status && filters.status !== 'all') ||
      (filters.paymentMethod && filters.paymentMethod !== 'all') ||
      (filters.source && filters.source !== 'all') ||
      (filters.driveId && filters.driveId !== 'all')
  );

  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(dateStr));
  };

  return (
    <div className="glass rounded-2xl p-4.5 space-y-3.5 backdrop-blur-xl bg-card/80 border border-border/50">
      <div className="flex items-center gap-3">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search donations by ID, donor name, or email..."
            value={filters.query || ''}
            onChange={(e) => {
              setFilters({ query: e.target.value });
            }}
            className="rounded-full pl-10 h-10 bg-background/50 border-border/60 focus:bg-background/80 transition-all duration-300"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-3 items-center">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="rounded-full h-9 px-4 w-auto justify-start text-left font-normal border-border/60">
              <CalendarDays className="mr-2 h-4 w-4 text-primary" />
              {filters.dateFrom ? formatDate(filters.dateFrom) : 'From date'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 rounded-2xl">
            <Calendar
              mode="single"
              selected={filters.dateFrom ? new Date(filters.dateFrom) : undefined}
              onSelect={(date) => {
                setFilters({ dateFrom: date ? date.toISOString() : null });
              }}
            />
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="rounded-full h-9 px-4 w-auto justify-start text-left font-normal border-border/60">
              <CalendarDays className="mr-2 h-4 w-4 text-primary" />
              {filters.dateTo ? formatDate(filters.dateTo) : 'To date'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 rounded-2xl">
            <Calendar
              mode="single"
              selected={filters.dateTo ? new Date(filters.dateTo) : undefined}
              onSelect={(date) => {
                setFilters({ dateTo: date ? date.toISOString() : null });
              }}
            />
          </PopoverContent>
        </Popover>

        <Select
          value={filters.status || 'all'}
          onValueChange={(val) => {
            setFilters({ status: val as DonationStatus | 'all' });
          }}
        >
          <SelectTrigger className="rounded-full h-9 px-4 w-auto min-w-[120px] border-border/60">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.paymentMethod || 'all'}
          onValueChange={(val) => {
            setFilters({ paymentMethod: val as PaymentMethod | 'all' });
          }}
        >
          <SelectTrigger className="rounded-full h-9 px-4 w-auto min-w-[140px] border-border/60">
            <SelectValue placeholder="Payment Method" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">All Methods</SelectItem>
            <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
            <SelectItem value="upi">UPI</SelectItem>
            <SelectItem value="razorpay">Razorpay</SelectItem>
            <SelectItem value="cash">Cash</SelectItem>
            <SelectItem value="cheque">Cheque</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.source || 'all'}
          onValueChange={(val) => {
            setFilters({ source: val as DonationSource | 'all' });
          }}
        >
          <SelectTrigger className="rounded-full h-9 px-4 w-auto min-w-[120px] border-border/60">
            <SelectValue placeholder="Source" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">All Sources</SelectItem>
            <SelectItem value="manual">Manual</SelectItem>
            <SelectItem value="webhook">Webhook</SelectItem>
            <SelectItem value="cron">Cron</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.driveId || 'all'}
          onValueChange={(val) => {
            setFilters({ driveId: val });
          }}
        >
          <SelectTrigger className="rounded-full h-9 px-4 w-auto min-w-[140px] border-border/60">
            <SelectValue placeholder="Drive" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">All Drives</SelectItem>
            {drives.map((drive) => {
              return (
                <SelectItem key={drive._id} value={drive._id}>
                  {drive.title}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => { resetFilters(); }}
          className={cn(
            'rounded-full h-9 px-4 transition-all duration-300 text-xs font-medium',
            hasActiveFilters ? 'opacity-100 pointer-events-auto bg-primary/10 text-primary hover:bg-primary/20' : 'opacity-0 pointer-events-none'
          )}
        >
          <RotateCcw className="mr-2 h-3.5 w-3.5" />
          Reset
        </Button>
      </div>
    </div>
  );
}

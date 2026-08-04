'use client';

import { Search, RotateCcw } from 'lucide-react';

import { useDonationsStore } from '@/stores/useDonationsStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { type DonorSource } from '@/types';

export function DonorSearchFilters() {
  const donorFilters = useDonationsStore((state) => { return state.donorFilters; });
  const setDonorFilters = useDonationsStore((state) => { return state.setDonorFilters; });
  const resetDonorFilters = useDonationsStore((state) => { return state.resetDonorFilters; });
  const donors = useDonationsStore((state) => { return state.donors; });

  const allTags = Array.from(new Set(donors.flatMap((d) => { return d.tags; })));

  const hasActiveFilters = Boolean(
    donorFilters.query || donorFilters.source !== 'all' || donorFilters.tag !== 'all' || donorFilters.sortBy !== 'amount_desc'
  );

  return (
    <div className="glass rounded-2xl p-4.5 space-y-3.5 backdrop-blur-xl bg-card/80 border border-border/50 animate-fade-in-up stagger-1">
      <div className="flex items-center gap-3">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search donors by code, name, email, phone, city, or PAN..."
            value={donorFilters.query || ''}
            onChange={(e) => {
              setDonorFilters({ query: e.target.value });
            }}
            className="rounded-full pl-10 h-10 bg-background/50 border-border/60 focus:bg-background/80 transition-all duration-300"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-3 items-center">
        {/* Source Select */}
        <Select
          value={donorFilters.source}
          onValueChange={(val) => {
            setDonorFilters({ source: val as 'all' | DonorSource });
          }}
        >
          <SelectTrigger className="rounded-full h-9 px-4 w-auto min-w-[130px] border-border/60">
            <SelectValue placeholder="Source" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">All Sources</SelectItem>
            <SelectItem value="website">Website</SelectItem>
            <SelectItem value="manual">Manual</SelectItem>
            <SelectItem value="import">Import</SelectItem>
          </SelectContent>
        </Select>

        {/* Tag Select */}
        <Select
          value={donorFilters.tag}
          onValueChange={(val) => {
            setDonorFilters({ tag: val });
          }}
        >
          <SelectTrigger className="rounded-full h-9 px-4 w-auto min-w-[130px] border-border/60">
            <SelectValue placeholder="Tag" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">All Tags</SelectItem>
            {allTags.map((tag) => {
              return (
                <SelectItem key={tag} value={tag} className="capitalize">
                  {tag}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>

        {/* Sort By Select */}
        <Select
          value={donorFilters.sortBy}
          onValueChange={(val) => {
            setDonorFilters({ sortBy: val as 'amount_desc' | 'amount_asc' | 'count_desc' | 'recent' | 'name_asc' });
          }}
        >
          <SelectTrigger className="rounded-full h-9 px-4 w-auto min-w-[170px] border-border/60">
            <SelectValue placeholder="Sort By" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="amount_desc">Highest Raised (▼)</SelectItem>
            <SelectItem value="amount_asc">Lowest Raised (▲)</SelectItem>
            <SelectItem value="count_desc">Most Donations</SelectItem>
            <SelectItem value="recent">Most Recent Gift</SelectItem>
            <SelectItem value="name_asc">Name (A-Z)</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => { resetDonorFilters(); }}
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

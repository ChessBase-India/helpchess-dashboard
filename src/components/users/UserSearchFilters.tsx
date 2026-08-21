'use client';

import { Search, RotateCcw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { type UserStatus } from '@/types';

interface UserSearchFiltersProps {
  status: UserStatus | 'all';
  onStatusChange: (status: UserStatus | 'all') => void;
}

export function UserSearchFilters({ status, onStatusChange }: UserSearchFiltersProps) {
  const hasActiveFilters = status !== 'all';

  return (
    <div className="glass rounded-2xl p-4.5 space-y-3.5 backdrop-blur-xl bg-card/80 border border-border/50 animate-fade-in-up stagger-1">
      <div className="flex items-center gap-3">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Filter by name or email…"
            disabled
            title="Server-side search coming soon"
            className="rounded-full pl-10 h-10 bg-background/50 border-border/60 focus:bg-background/80 transition-all duration-300"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-3 items-center">
        {/* Status Select */}
        <Select value={status} onValueChange={(val) => { onStatusChange(val as UserStatus | 'all'); }}>
          <SelectTrigger className="rounded-full h-9 px-4 w-auto min-w-[130px] border-border/60">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => { onStatusChange('all'); }}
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

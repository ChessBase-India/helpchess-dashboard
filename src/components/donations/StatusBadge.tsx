'use client';

import { Badge } from '@/components/ui/badge';
import { type DonationStatus } from '@/types';
import { cn } from '@/lib/utils';

export function StatusBadge({ status }: { status: DonationStatus }) {
  let colors = '';
  let dotColors = '';
  let isPulse = false;

  if (status === 'completed') {
    colors = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 dark:bg-emerald-500/20 border-emerald-500/20 dark:border-emerald-500/30';
    dotColors = 'bg-emerald-500 dark:bg-emerald-400';
  } else if (status === 'pending') {
    colors = 'bg-amber-500/15 text-amber-700 dark:text-amber-300 dark:bg-amber-500/20 border-amber-500/20 dark:border-amber-500/30';
    dotColors = 'bg-amber-500 dark:bg-amber-400';
    isPulse = true;
  } else if (status === 'failed') {
    colors = 'bg-red-500/15 text-red-700 dark:text-red-300 dark:bg-red-500/20 border-red-500/20 dark:border-red-500/30';
    dotColors = 'bg-red-500 dark:bg-red-400';
  }

  return (
    <Badge variant="outline" className={cn('rounded-full gap-1.5 font-medium capitalize', colors)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', dotColors, isPulse ? 'animate-pulse' : '')} />
      {status}
    </Badge>
  );
}

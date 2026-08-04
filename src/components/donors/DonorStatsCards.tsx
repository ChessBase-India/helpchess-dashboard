'use client';

import { useState, useEffect } from 'react';
import { Users, IndianRupee, Calculator, Globe } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';

interface DonorStatsCardsProps {
  totalDonors: number;
  totalRaised: number;
  websiteDonorsCount: number;
  manualDonorsCount: number;
}

function useCountUp(target: number, duration = 1000): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (target === 0) {
      return;
    }
    const startTime = performance.now();
    let animFrame: number;
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        animFrame = requestAnimationFrame(animate);
      }
    };
    animFrame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animFrame);
    };
  }, [target, duration]);
  return count;
}

export function DonorStatsCards({
  totalDonors,
  totalRaised,
  websiteDonorsCount,
  manualDonorsCount,
}: DonorStatsCardsProps) {
  const animatedTotalDonors = useCountUp(totalDonors);
  const animatedTotalRaised = useCountUp(totalRaised);
  const avgContribution = totalDonors > 0 ? Math.round(totalRaised / totalDonors) : 0;
  const animatedAvgContribution = useCountUp(avgContribution);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Card 1: Total Donors */}
      <Card className="group backdrop-blur-xl bg-card/80 border border-border/50 rounded-2xl border-l-4 border-l-chart-1 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 animate-fade-in-up stagger-1 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Total Donors</p>
              <p className="text-3xl font-bold tracking-tight">{animatedTotalDonors}</p>
              <p className="text-xs text-muted-foreground">Registered profiles</p>
            </div>
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110 group-hover:bg-primary/20">
              <Users className="h-6 w-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Card 2: Total Raised */}
      <Card className="group backdrop-blur-xl bg-card/80 border border-border/50 rounded-2xl border-l-4 border-l-chart-2 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 animate-fade-in-up stagger-2 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Total Raised</p>
              <p className="text-3xl font-bold tracking-tight">{formatCurrency(animatedTotalRaised)}</p>
              <p className="text-xs text-muted-foreground">Cumulative contributions</p>
            </div>
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110 group-hover:bg-primary/20">
              <IndianRupee className="h-6 w-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Card 3: Avg Contribution */}
      <Card className="group backdrop-blur-xl bg-card/80 border border-border/50 rounded-2xl border-l-4 border-l-chart-3 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 animate-fade-in-up stagger-3 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Avg / Donor</p>
              <p className="text-3xl font-bold tracking-tight">{formatCurrency(animatedAvgContribution)}</p>
              <p className="text-xs text-muted-foreground">Average gift size</p>
            </div>
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110 group-hover:bg-primary/20">
              <Calculator className="h-6 w-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Card 4: Web vs Manual */}
      <Card className="group backdrop-blur-xl bg-card/80 border border-border/50 rounded-2xl border-l-4 border-l-chart-4 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 animate-fade-in-up stagger-4 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Sources Breakdown</p>
              <p className="text-3xl font-bold tracking-tight">{websiteDonorsCount} Web / {manualDonorsCount} Manual</p>
              <p className="text-xs text-muted-foreground">Acquisition channels</p>
            </div>
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110 group-hover:bg-primary/20">
              <Globe className="h-6 w-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

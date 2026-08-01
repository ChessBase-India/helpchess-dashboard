'use client';

import { Mail, Phone, MapPin, CreditCard, Calendar, HandCoins } from 'lucide-react';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { StatusBadge } from '@/components/donations/StatusBadge';
import { useDonationsStore } from '@/stores/useDonationsStore';
import { type Donor } from '@/types';

interface DonorDetailsSheetProps {
  donor: Donor | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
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

export function DonorDetailsSheet({ donor, open, onOpenChange }: DonorDetailsSheetProps) {
  const getDonationsByDonorId = useDonationsStore((s) => s.getDonationsByDonorId);
  const donorDonations = donor ? getDonationsByDonorId(donor._id) : [];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) {
      return 'N/A';
    }
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(dateStr));
  };

  if (!donor) {
    return null;
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-xl w-full overflow-y-auto p-6 space-y-6">
        <SheetHeader className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/30 via-primary/10 to-transparent border border-primary/20 flex items-center justify-center shrink-0 shadow-inner">
              <span className="text-xl font-bold text-primary font-mono">{getInitials(donor.fullName)}</span>
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-muted-foreground font-semibold">{donor.donorCode}</span>
                <Badge variant="outline" className="capitalize rounded-full text-xs">
                  {donor.source}
                </Badge>
              </div>
              <SheetTitle className="text-2xl font-bold font-heading text-foreground truncate">
                {donor.fullName}
              </SheetTitle>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {donor.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="rounded-full text-[10px] uppercase font-mono tracking-wider">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </SheetHeader>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-muted/30 border border-border/40">
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-wider uppercase text-muted-foreground">Total Raised</span>
            <p className="text-lg font-bold text-foreground tabular-nums">{formatCurrency(donor.totalDonationAmount)}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-wider uppercase text-muted-foreground">Donations</span>
            <p className="text-lg font-bold text-foreground tabular-nums">{donor.totalDonationCount} gifts</p>
          </div>
          <div className="space-y-1 col-span-2 sm:col-span-1">
            <span className="text-[10px] font-mono tracking-wider uppercase text-muted-foreground">Last Active</span>
            <p className="text-sm font-semibold text-foreground">{formatDate(donor.lastDonationAt)}</p>
          </div>
        </div>

        <Separator className="opacity-50" />

        {/* Contact & Address Section */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">Contact Details</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Mail className="h-4 w-4 text-primary shrink-0" />
              <span className="truncate text-foreground font-medium">{donor.email}</span>
            </div>
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Phone className="h-4 w-4 text-primary shrink-0" />
              <span className="text-foreground font-medium">{donor.phone}</span>
            </div>
            {donor.panNumber && (
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <CreditCard className="h-4 w-4 text-primary shrink-0" />
                <span className="text-foreground font-mono text-xs">PAN: {donor.panNumber}</span>
              </div>
            )}
            {donor.address && (
              <div className="flex items-start gap-2.5 text-muted-foreground col-span-1 sm:col-span-2">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="text-foreground text-xs leading-relaxed">
                  {donor.address.line1}, {donor.address.city}, {donor.address.state} - {donor.address.pincode}, {donor.address.country}
                </span>
              </div>
            )}
          </div>
        </div>

        <Separator className="opacity-50" />

        {/* Donation History List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <HandCoins className="h-4 w-4 text-primary" />
              Donation History ({donorDonations.length})
            </h4>
          </div>

          {donorDonations.length === 0 ? (
            <div className="text-center py-6 text-xs text-muted-foreground bg-muted/20 rounded-xl">
              No recorded transactions for this donor yet.
            </div>
          ) : (
            <div className="space-y-2">
              {donorDonations.map((don) => (
                <div
                  key={don._id}
                  className="flex items-center justify-between p-3 rounded-xl bg-card border border-border/40 hover:bg-muted/30 transition-all duration-200"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-foreground">{don.donationNumber}</span>
                      <Badge variant="secondary" className="text-[10px] rounded-full">
                        {don.driveTitle}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(don.date)}
                      </span>
                      <span className="capitalize">&middot; {don.paymentMethod.replace(/_/g, ' ')}</span>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-sm font-bold text-foreground tabular-nums">{formatCurrency(don.amount)}</p>
                    <StatusBadge status={don.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

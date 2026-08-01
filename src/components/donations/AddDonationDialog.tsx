'use client';

import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { toast } from 'sonner';

import { useDonationsStore } from '@/stores/useDonationsStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { DonorCombobox } from './DonorCombobox';
import { type PaymentMethod, type DonationStatus, type DonorSource } from '@/types';

interface AddDonationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddDonationDialog({ open, onOpenChange }: AddDonationDialogProps) {
  const store = useDonationsStore();
  const [selectedDonorId, setSelectedDonorId] = useState<string | null>(null);
  const [isNewDonor, setIsNewDonor] = useState(false);
  const [newDonorFirstName, setNewDonorFirstName] = useState('');
  const [newDonorLastName, setNewDonorLastName] = useState('');
  const [newDonorEmail, setNewDonorEmail] = useState('');
  const [newDonorPhone, setNewDonorPhone] = useState('');
  
  const [driveId, setDriveId] = useState('drive_general');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bank_transfer');
  const [receiptNumber, setReceiptNumber] = useState('');
  const [status, setStatus] = useState<DonationStatus>('completed');
  const [remarks, setRemarks] = useState('');

  const formatDate = (dateObj: Date) => {
    return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(dateObj);
  };

  const handleSubmit = () => {
    if (!amount || Number(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    if (!receiptNumber) {
      toast.error('Please enter a receipt number');
      return;
    }
    if (!date) {
      toast.error('Please select a date');
      return;
    }

    let donorId = selectedDonorId;

    if (isNewDonor) {
      if (!newDonorFirstName || !newDonorEmail) {
        toast.error('Please fill required new donor fields');
        return;
      }
      const fullName = `${newDonorFirstName} ${newDonorLastName}`.trim();
      donorId = store.addDonor({
        firstName: newDonorFirstName,
        lastName: newDonorLastName,
        fullName,
        email: newDonorEmail,
        phone: newDonorPhone,
        source: 'manual' as DonorSource,
        tags: ['manual'],
      });
    } else if (!donorId) {
      toast.error('Please select a donor');
      return;
    }

    store.addDonation({
      donorId: donorId as string,
      driveId,
      amount: Number(amount),
      currency: 'INR',
      date: date.toISOString(),
      paymentMethod,
      receiptNumber,
      status,
      remarks,
      source: 'manual',
      receiptGenerated: false,
      certificateGenerated: false,
      emailSent: false
    });

    toast.success('Donation added successfully');
    handleClose();
  };

  const handleClose = () => {
    setSelectedDonorId(null);
    setIsNewDonor(false);
    setNewDonorFirstName('');
    setNewDonorLastName('');
    setNewDonorEmail('');
    setNewDonorPhone('');
    setDriveId('drive_general');
    setAmount('');
    setDate(new Date());
    setPaymentMethod('bank_transfer');
    setReceiptNumber('');
    setStatus('completed');
    setRemarks('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={(val) => { if (!val) { handleClose(); } else { onOpenChange(val); } }}>
      <DialogContent className="sm:max-w-lg rounded-2xl">
        <DialogHeader>
          <DialogTitle>Add Donation</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label>Donor</Label>
            <DonorCombobox
              value={selectedDonorId}
              onChange={(val) => {
                setSelectedDonorId(val);
                setIsNewDonor(false);
              }}
              onAddNew={() => {
                setIsNewDonor(true);
                setSelectedDonorId(null);
              }}
            />
          </div>

          {isNewDonor ? (
            <div className="border border-border/50 rounded-xl p-3 space-y-3 animate-in fade-in zoom-in-95 duration-200 bg-muted/20">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input value={newDonorFirstName} onChange={(e) => { setNewDonorFirstName(e.target.value); }} className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input value={newDonorLastName} onChange={(e) => { setNewDonorLastName(e.target.value); }} className="rounded-xl" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" value={newDonorEmail} onChange={(e) => { setNewDonorEmail(e.target.value); }} className="rounded-xl" />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input type="tel" value={newDonorPhone} onChange={(e) => { setNewDonorPhone(e.target.value); }} className="rounded-xl" />
              </div>
            </div>
          ) : null}

          <div className="space-y-2">
            <Label>Drive</Label>
            <Select value={driveId} onValueChange={setDriveId}>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Select a drive" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                {store.drives.map((drive) => {
                  return (
                    <SelectItem key={drive._id} value={drive._id}>
                      {drive.title}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Amount (₹)</Label>
              <Input type="number" min="1" placeholder="Amount in ₹" value={amount} onChange={(e) => { setAmount(e.target.value); }} className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label>Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full rounded-xl justify-start text-left font-normal">
                    <CalendarDays className="mr-2 h-4 w-4" />
                    {date ? formatDate(date) : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 rounded-2xl">
                  <Calendar mode="single" selected={date} onSelect={setDate} />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Payment Method</Label>
              <Select value={paymentMethod} onValueChange={(val) => { setPaymentMethod(val as PaymentMethod); }}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Method" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="razorpay">Razorpay</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="cheque">Cheque</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Receipt Number</Label>
              <Input value={receiptNumber} onChange={(e) => { setReceiptNumber(e.target.value); }} className="rounded-xl" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={(val) => { setStatus(val as DonationStatus); }}>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Remarks</Label>
            <Textarea value={remarks} onChange={(e) => { setRemarks(e.target.value); }} className="rounded-xl resize-none" rows={2} />
          </div>
        </div>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => { handleClose(); }} className="rounded-full px-5 text-xs">Cancel</Button>
          <Button onClick={handleSubmit} className="rounded-full px-5 text-xs bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all">
            Add Donation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

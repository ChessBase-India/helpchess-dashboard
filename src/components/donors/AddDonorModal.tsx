'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useDonationsStore } from '@/stores/useDonationsStore';
import { type DonorSource } from '@/types';

interface AddDonorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddDonorModal({ open, onOpenChange }: AddDonorModalProps) {
  const addDonor = useDonationsStore((state) => { return state.addDonor; });

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [source, setSource] = useState<DonorSource>('manual');
  const [tagsInput, setTagsInput] = useState('');

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setPanNumber('');
    setCity('');
    setState('');
    setSource('manual');
    setTagsInput('');
  };

  const handleClose = () => {
    resetForm();
    onOpenChange(false);
  };

  const handleSubmit = () => {
    if (!firstName.trim() || !lastName.trim()) {
      toast.error('Please enter donor first and last name');
      return;
    }
    if (!email.trim()) {
      toast.error('Please enter donor email address');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => { return t.trim().toLowerCase(); })
      .filter(Boolean);

    addDonor({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      fullName: `${firstName.trim()} ${lastName.trim()}`,
      email: email.trim(),
      phone: phone.trim(),
      panNumber: panNumber.trim().toUpperCase() || undefined,
      address: city || state ? {
        line1: '',
        city: city.trim(),
        state: state.trim(),
        pincode: '',
        country: 'India',
      } : undefined,
      source,
      tags: tags.length > 0 ? tags : ['manual'],
    });

    toast.success(`Donor profile created successfully!`);
    handleClose();
  };

  return (
    <Dialog open={open} onOpenChange={(val) => { if (!val) { handleClose(); } else { onOpenChange(val); } }}>
      <DialogContent className="sm:max-w-lg rounded-2xl">
        <DialogHeader>
          <DialogTitle>Add New Donor</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>First Name</Label>
              <Input value={firstName} onChange={(e) => { setFirstName(e.target.value); }} className="rounded-xl" placeholder="e.g. Rahul" />
            </div>
            <div className="space-y-1.5">
              <Label>Last Name</Label>
              <Input value={lastName} onChange={(e) => { setLastName(e.target.value); }} className="rounded-xl" placeholder="e.g. Verma" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input type="email" value={email} onChange={(e) => { setEmail(e.target.value); }} className="rounded-xl" placeholder="rahul@example.com" />
            </div>
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); }} className="rounded-xl" placeholder="+91 98765 43210" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>PAN Number (Optional)</Label>
              <Input value={panNumber} onChange={(e) => { setPanNumber(e.target.value); }} className="rounded-xl uppercase font-mono" placeholder="ABCDE1234F" />
            </div>
            <div className="space-y-1.5">
              <Label>Source</Label>
              <Select value={source} onValueChange={(val) => { setSource(val as DonorSource); }}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Source" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="manual">Manual</SelectItem>
                  <SelectItem value="website">Website</SelectItem>
                  <SelectItem value="import">Import</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>City</Label>
              <Input value={city} onChange={(e) => { setCity(e.target.value); }} className="rounded-xl" placeholder="e.g. Mumbai" />
            </div>
            <div className="space-y-1.5">
              <Label>State</Label>
              <Input value={state} onChange={(e) => { setState(e.target.value); }} className="rounded-xl" placeholder="e.g. Maharashtra" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Tags (Comma separated)</Label>
            <Input value={tagsInput} onChange={(e) => { setTagsInput(e.target.value); }} className="rounded-xl" placeholder="e.g. vip, corporate, recurring" />
          </div>
        </div>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={handleClose} className="rounded-full px-5 text-xs">Cancel</Button>
          <Button onClick={handleSubmit} className="rounded-full px-5 text-xs bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all">
            Save Profile
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

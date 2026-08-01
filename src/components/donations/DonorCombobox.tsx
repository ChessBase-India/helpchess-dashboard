'use client';

import { useState } from 'react';
import { Check, ChevronsUpDown, Plus } from 'lucide-react';

import { useDonationsStore } from '@/stores/useDonationsStore';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface DonorComboboxProps {
  value: string | null;
  onChange: (donorId: string | null) => void;
  onAddNew: () => void;
}

export function DonorCombobox({ value, onChange, onAddNew }: DonorComboboxProps) {
  const [open, setOpen] = useState(false);
  const donors = useDonationsStore((state) => {
    return state.donors;
  });

  const selectedDonor = donors.find((d) => {
    return d._id === value;
  });

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between rounded-lg border border-input bg-transparent font-normal"
        >
          {selectedDonor ? (
            <span>{selectedDonor.firstName} {selectedDonor.lastName} ({selectedDonor.donorCode})</span>
          ) : (
            <span className="text-muted-foreground">Select a donor...</span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search donors..." />
          <CommandList>
            <CommandEmpty>No donors found.</CommandEmpty>
            <CommandGroup>
              <CommandItem
                onSelect={() => {
                  onAddNew();
                  setOpen(false);
                }}
                className="font-medium text-primary cursor-pointer"
              >
                <Plus className="mr-2 h-4 w-4" />
                ➕ Add New Donor
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Donors">
              {donors.map((donor) => {
                return (
                  <CommandItem
                    key={donor._id}
                    value={`${donor.firstName} ${donor.lastName} ${donor.donorCode} ${donor.email}`}
                    onSelect={() => {
                      onChange(donor._id);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === donor._id ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <div className="flex flex-col">
                      <span>{donor.firstName} {donor.lastName} ({donor.donorCode})</span>
                      <span className="text-xs text-muted-foreground">{donor.email}</span>
                    </div>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

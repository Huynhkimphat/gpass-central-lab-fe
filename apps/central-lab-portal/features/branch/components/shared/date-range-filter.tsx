'use client';

import { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { IconCalendar, IconX } from '@tabler/icons-react';
import { endOfMonth, format, startOfMonth, subDays, subMonths } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

type DatePreset = {
  label: string;
  getValue: () => { start: Date; end: Date };
};

const DATE_PRESETS: DatePreset[] = [
  {
    label: 'Last 7 days',
    getValue: () => ({
      start: subDays(new Date(), 7),
      end: new Date(),
    }),
  },
  {
    label: 'Last 30 days',
    getValue: () => ({
      start: subDays(new Date(), 30),
      end: new Date(),
    }),
  },
  {
    label: 'This month',
    getValue: () => ({
      start: startOfMonth(new Date()),
      end: endOfMonth(new Date()),
    }),
  },
  {
    label: 'Last month',
    getValue: () => {
      const lastMonth = subMonths(new Date(), 1);
      return {
        start: startOfMonth(lastMonth),
        end: endOfMonth(lastMonth),
      };
    },
  },
];

export function DateRangeFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);

  const startDateParam = searchParams.get('startDate');
  const endDateParam = searchParams.get('endDate');

  const startDate = startDateParam ? new Date(startDateParam) : subDays(new Date(), 30);
  const endDate = endDateParam ? new Date(endDateParam) : new Date();

  const updateSearchParams = (start: Date, end: Date) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('startDate', start.toISOString());
    params.set('endDate', end.toISOString());
    router.push(`${pathname}?${params.toString()}` as Route);
  };

  const handlePresetClick = (preset: DatePreset) => {
    const { start, end } = preset.getValue();
    updateSearchParams(start, end);
    setOpen(false);
  };

  const handleClear = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('startDate');
    params.delete('endDate');
    router.push(`${pathname}?${params.toString()}` as Route);
  };

  const handleCustomDateChange = (start: Date, end: Date) => {
    updateSearchParams(start, end);
  };

  const formatDateRange = () => {
    if (!startDate || !endDate) return 'Select date range';
    return `${format(startDate, 'MMM d, yyyy')} - ${format(endDate, 'MMM d, yyyy')}`;
  };

  return (
    <div className='flex items-center gap-2'>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant='outline'
              size='sm'
              className='justify-start text-left font-normal'
            >
              <IconCalendar className='mr-2 size-4' />
              <span className='text-sm'>{formatDateRange()}</span>
            </Button>
          }
        ></PopoverTrigger>
        <PopoverContent className='w-auto p-0' align='start'>
          <div className='p-3'>
            <div className='mb-3'>
              <p className='text-sm font-medium'>Quick select</p>
              <div className='mt-2 grid gap-1'>
                {DATE_PRESETS.map((preset) => (
                  <Button
                    key={preset.label}
                    variant='ghost'
                    size='sm'
                    className='justify-start'
                    onClick={() => handlePresetClick(preset)}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
            </div>
            <div className='border-t pt-3'>
              <p className='mb-2 text-sm font-medium'>Custom range</p>
              <div className='grid gap-2'>
                <div>
                  <label className='text-xs text-muted-foreground'>Start Date</label>
                  <input
                    type='date'
                    className='mt-1 w-full rounded-md border px-3 py-2 text-sm'
                    value={startDate ? format(startDate, 'yyyy-MM-dd') : ''}
                    onChange={(e) => {
                      const newStart = new Date(e.target.value);
                      handleCustomDateChange(newStart, endDate);
                    }}
                  />
                </div>
                <div>
                  <label className='text-xs text-muted-foreground'>End Date</label>
                  <input
                    type='date'
                    className='mt-1 w-full rounded-md border px-3 py-2 text-sm'
                    value={endDate ? format(endDate, 'yyyy-MM-dd') : ''}
                    onChange={(e) => {
                      const newEnd = new Date(e.target.value);
                      handleCustomDateChange(startDate, newEnd);
                    }}
                  />
                </div>
                <Button size='sm' onClick={() => setOpen(false)}>
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
      {(startDateParam || endDateParam) && (
        <Button variant='ghost' size='sm' onClick={handleClear}>
          <IconX className='size-4' />
        </Button>
      )}
    </div>
  );
}

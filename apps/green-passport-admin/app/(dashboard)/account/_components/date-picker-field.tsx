'use client';

import { IconCalendar } from '@tabler/icons-react';
import dayjs from 'dayjs';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface SingleDatePickerProps {
  date?: Date;
  onDateChange: (date: Date | undefined) => void;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
}

export function DatePickerField({
  date,
  onDateChange,
  placeholder = 'Pick date',
  minDate,
  maxDate,
}: SingleDatePickerProps) {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant='outline'
            className={cn(
              'w-full justify-start text-left font-normal',
              !date && 'text-muted-foreground'
            )}
          />
        }
      >
        <IconCalendar className='mr-2 size-4' />
        {date ? dayjs(date).format('MMM DD YYYY') : <span>{placeholder}</span>}
      </PopoverTrigger>
      <PopoverContent className='w-auto p-0' align='start'>
        <Calendar
          mode='single'
          selected={date}
          onSelect={onDateChange}
          disabled={(day) => {
            if (minDate && day < minDate) return true;
            if (maxDate && day > maxDate) return true;
            return false;
          }}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  );
}

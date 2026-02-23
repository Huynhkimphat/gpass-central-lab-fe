'use client';

import { useState } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/th';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { CalendarIcon } from 'lucide-react';
import { DateRange } from 'react-day-picker';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

dayjs.extend(localizedFormat);

/**
 * Format date with Buddhist Era (BE) for Thai locale
 * Converts CE year to BE year by adding 543
 */
function formatDateBE(date: Date, formatStr: string = 'D MMM YYYY'): string {
  const d = dayjs(date).locale('th');
  const formatted = d.format(formatStr);
  const ceYear = d.year();
  const beYear = ceYear + 543;
  // Replace CE year with BE year
  return formatted.replace(ceYear.toString(), beYear.toString());
}

export type DatePreset = {
  label: string;
  getValue: () => { from: Date; to: Date };
};

export const DEFAULT_DATE_PRESETS: DatePreset[] = [
  {
    label: 'Last 7 days',
    getValue: () => ({
      from: dayjs().subtract(7, 'day').toDate(),
      to: dayjs().toDate(),
    }),
  },
  {
    label: 'Last 30 days',
    getValue: () => ({
      from: dayjs().subtract(30, 'day').toDate(),
      to: dayjs().toDate(),
    }),
  },
  {
    label: 'This month',
    getValue: () => ({
      from: dayjs().startOf('month').toDate(),
      to: dayjs().endOf('month').toDate(),
    }),
  },
  {
    label: 'Last month',
    getValue: () => {
      const lastMonth = dayjs().subtract(1, 'month');
      return {
        from: lastMonth.startOf('month').toDate(),
        to: lastMonth.endOf('month').toDate(),
      };
    },
  },
];

interface DateRangePickerProps {
  date?: DateRange;
  onDateChange: (date: DateRange | undefined) => void;
  presets?: DatePreset[];
  numberOfMonths?: number;
  align?: 'start' | 'end' | 'center';
  placeholder?: string;
  className?: string;
  size?: 'sm' | 'default' | 'lg';
  showPresets?: boolean;
  locale?: 'en' | 'th';
}

export function DateRangePicker({
  date,
  onDateChange,
  presets = DEFAULT_DATE_PRESETS,
  numberOfMonths = 2,
  align = 'start',
  placeholder = 'Pick a date range',
  className,
  size = 'default',
  showPresets = true,
  locale = 'en',
}: DateRangePickerProps) {
  const [tempDate, setTempDate] = useState<DateRange | undefined>(date);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenChange = (open: boolean) => {
    if (open) {
      setTempDate(date);
    }
    setIsOpen(open);
  };

  const handlePresetClick = (preset: DatePreset) => {
    const { from, to } = preset.getValue();
    const newDateRange = { from, to };
    setTempDate(newDateRange);
    onDateChange(newDateRange);
    setIsOpen(false);
  };

  const handleApply = () => {
    if (tempDate?.from && tempDate?.to) {
      onDateChange(tempDate);
      setIsOpen(false);
    }
  };

  const handleCancel = () => {
    setTempDate(date);
    setIsOpen(false);
  };

  const formatDateRange = () => {
    if (!date?.from) return placeholder;

    if (locale === 'th') {
      if (!date?.to) return formatDateBE(date.from);
      return `${formatDateBE(date.from)} - ${formatDateBE(date.to)}`;
    }

    const formatStr = 'D MMM YYYY';
    if (!date?.to) return dayjs(date.from).format(formatStr);
    return `${dayjs(date.from).format(formatStr)} - ${dayjs(date.to).format(formatStr)}`;
  };

  // Custom formatters for Buddhist Era calendar
  const calendarFormatters =
    locale === 'th'
      ? {
        formatCaption: (date: Date) => {
          const d = dayjs(date).locale('th');
          const ceYear = d.year();
          const beYear = ceYear + 543;
          return d.format('MMMM').concat(' ', beYear.toString());
        },
        formatYearDropdown: (date: Date) => {
          const ceYear = date.getFullYear();
          const beYear = ceYear + 543;
          return beYear.toString();
        },
        formatMonthDropdown: (date: Date) => {
          return dayjs(date).locale('th').format('MMMM');
        },
      }
      : undefined;

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <Button
            variant='outline'
            size={size}
            className={cn('justify-start text-left font-normal', className)}
          >
            <CalendarIcon className='mr-2 size-4' />
            <span className='text-sm'>{formatDateRange()}</span>
          </Button>
        }
      ></PopoverTrigger>
      <PopoverContent className='w-auto p-0' align={align}>
        <div className='flex'>
          {/* Left side - Presets */}
          {showPresets && presets.length > 0 && (
            <div className='border-r p-3 w-40'>
              <p className='text-sm font-medium mb-2'>Quick select</p>
              <div className='grid gap-1'>
                {presets.map((preset) => (
                  <Button
                    key={preset.label}
                    variant='ghost'
                    size='sm'
                    className='justify-start text-sm'
                    onClick={() => handlePresetClick(preset)}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Right side - Calendar */}
          <div className='flex flex-col'>
            <Calendar
              mode='range'
              defaultMonth={tempDate?.from}
              selected={tempDate}
              onSelect={setTempDate}
              numberOfMonths={numberOfMonths}
              formatters={calendarFormatters}
            />
            <div className='flex justify-between p-3 border-t'>
              <Button variant='ghost' size='sm' onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                size='sm'
                onClick={handleApply}
                disabled={!tempDate?.from || !tempDate?.to}
              >
                Apply
              </Button>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}


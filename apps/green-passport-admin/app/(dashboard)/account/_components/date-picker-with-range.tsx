'use client';

import { useState, useEffect } from 'react';
import { DateRange } from 'react-day-picker';
import { useTranslation } from '@/providers/locale-context';
import { Field } from '@/components/ui/field';
import { DateRangePicker } from '@/components/ui/date-range-picker';

interface DatePickerFieldProps {
  minDate?: Date;
  maxDate?: Date;
  onDateChange: (dateRange: DateRange | undefined) => void;
}

export function DatePickerWithRange({
  minDate,
  maxDate,
  onDateChange,
}: DatePickerFieldProps) {
  const { locale } = useTranslation();
  const [date, setDate] = useState<DateRange | undefined>({
    from: minDate,
    to: maxDate,
  });

  useEffect(() => {
    setDate({
      from: minDate,
      to: maxDate,
    });
  }, [minDate, maxDate]);

  const handleDateChange = (newDate: DateRange | undefined) => {
    setDate(newDate);
    onDateChange(newDate);
  };

  return (
    <Field className='mx-auto'>
      <DateRangePicker
        date={date}
        onDateChange={handleDateChange}
        numberOfMonths={2}
        align='start'
        placeholder='Pick a date'
        showPresets={false}
        className='px-2.5'
        locale={locale}
      />
    </Field>
  );
}

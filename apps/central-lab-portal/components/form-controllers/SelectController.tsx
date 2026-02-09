'use client';

import {
  type Control,
  type FieldValues,
  type Path,
  useController,
} from 'react-hook-form';

import { FieldWrapper } from '@/components/form-controllers/FieldWrapper';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectControllerProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  options: SelectOption[];
  label?: string;
  required?: boolean;
  description?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * SelectController - Controller layer wrapping Select with react-hook-form
 * Handles validation state and error display automatically
 */
export const SelectController = <T extends FieldValues>({
  name,
  control,
  options,
  label,
  required,
  description,
  placeholder = 'Select an option',
  disabled,
  className,
}: SelectControllerProps<T>) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  const selectedOption = options.find((opt) => opt.value === field.value);

  return (
    <FieldWrapper
      label={label}
      required={required}
      error={error?.message}
      description={description}
      invalid={!!error}
      className={className}
    >
      <Select
        value={field.value ?? ''}
        onValueChange={field.onChange}
        disabled={disabled}
      >
        <SelectTrigger className='w-full'>
          <SelectValue placeholder={placeholder}>{selectedOption?.label}</SelectValue>
        </SelectTrigger>
        <SelectContent className='p-2'>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FieldWrapper>
  );
};

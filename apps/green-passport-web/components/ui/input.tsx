'use client';
import { forwardRef, useId, useMemo, useState } from 'react';

import { X } from 'lucide-react';

import { useControlledState } from '@/hooks/use-controlled-state';
import { cn } from '@/lib/utils/tw';

type ClassNames = Partial<{
  root: string;
  input: string;
  xIcon: string;
}>;

type InputProps = React.ComponentProps<'input'> & {
  defaultValue?: string;
  value?: string;
  onClear?: () => void;
  onValueChange?: (value: string) => void;
  clearable?: boolean;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  classNames?: ClassNames;
};
const Input = forwardRef<HTMLInputElement, InputProps>(function InputComponent(
  {
    startContent,
    endContent,
    clearable = true,
    className,
    classNames,
    value: propsValue,
    defaultValue,
    onValueChange,
    onClear,
    ...props
  },
  ref
) {
  const autoId = useId();
  const id = props.id || autoId;
  const [value, onChange] = useControlledState<string>({
    defaultValue: defaultValue,
    value: propsValue,
    onValueChange: onValueChange,
  });
  const [focused, setFocused] = useState(false);

  const end = useMemo(() => {
    if (clearable && value) {
      return (
        <X
          className={cn('text-neutral-500 cursor-pointer', classNames?.xIcon)}
          size={20}
          onClick={() => {
            onChange('');
            onClear?.();
          }}
        />
      );
    }
    return endContent;
  }, [endContent, clearable, value, onChange, classNames?.xIcon, onClear]);

  return (
    <label
      htmlFor={id}
      className={cn(
        'flex items-center rounded-lg border border-border p-3 m-auto gap-2',
        focused && 'border-border-brand input-shadow-ring',
        classNames?.root
      )}
    >
      {startContent}
      <input
        {...props}
        value={value || ''}
        onChange={(e) => {
          onChange(e.target.value);
          props.onChange?.(e);
        }}
        id={id}
        className={cn('h-full w-full outline-none', classNames?.input, className)}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        ref={ref}
      />
      {end}
    </label>
  );
});

export default Input;

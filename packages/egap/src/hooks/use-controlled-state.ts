'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

type AnyType = string | number | boolean | object | Array<unknown> | null | undefined;

type setStateAction<T> = (
  value: T | ((prevValue: T | undefined) => T | undefined)
) => void;
type useControlledStateProps<T> = {
  defaultValue?: T;
  value?: T;
  onValueChange?: (prevValue: T) => unknown;
  allowUndefinedSync?: boolean;
};

export const useControlledState = <T extends AnyType>(
  props: useControlledStateProps<T>
) => {
  const { defaultValue, value, onValueChange, allowUndefinedSync = false } = props;
  const [internalValue, setInternalValue] = useState(defaultValue);

  useEffect(() => {
    if (allowUndefinedSync || value !== undefined) {
      setInternalValue(value);
    }
  }, [value, allowUndefinedSync]);

  const onChange: setStateAction<T> = useCallback(
    (updater) => {
      if (typeof updater === 'function') {
        setInternalValue((prevValue) => {
          const val = updater(prevValue);
          if (onValueChange) {
            onValueChange(val);
          }
          return val;
        });
      } else {
        setInternalValue(updater);
        if (onValueChange) {
          onValueChange(updater);
        }
      }
    },
    [onValueChange]
  );

  return useMemo(
    () => [internalValue, onChange] as [T, setStateAction<T>],
    [internalValue, onChange]
  );
};

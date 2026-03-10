'use client';
import React from 'react';

import { Button } from '@dt/base-ui/components/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { interpolate } from '@/lib/i18n';
import { useI18n } from '@/providers/locale-context';

interface MobilePaginationProps {
  page: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
}

const MobilePagination = (props: MobilePaginationProps) => {
  const { page, total, onNext, onPrev } = props;
  const { messages } = useI18n();
  const dict = messages.pagination;
  return (
    <div className='flex items-center justify-between w-full'>
      <Button
        className='size-10 text-black !bg-white'
        variant='outline'
        size='icon'
        onClick={onPrev}
        disabled={page <= 1}
      >
        <ArrowLeft />
      </Button>
      <span className='text-sm leading-[1.4]'>
        {interpolate(dict.page, {
          page: page.toString(),
          total: total.toString(),
        })}
      </span>
      <Button
        className='size-10 text-black !bg-white'
        variant='outline'
        size='icon'
        onClick={onNext}
        disabled={page >= total}
      >
        <ArrowRight />
      </Button>
    </div>
  );
};

export default MobilePagination;

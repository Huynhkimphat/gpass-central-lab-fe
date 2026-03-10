'use client';

import { Button } from '@dt/base-ui/components/button';
import clsx from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { PaginationItemType, usePagination } from './use-base-pagination';

interface PaginationProps {
  total: number;
  page: number;
  siblings?: number;
  boundaries?: number;
  showControls?: boolean;
  initialPage?: number;
  onChange: (page: number) => void;
}

const Pagination = (props: PaginationProps) => {
  const { total, page, siblings, boundaries, showControls, initialPage, onChange } =
    props;
  const { range, activePage, setPage, next, previous } = usePagination({
    total,
    page,
    siblings,
    boundaries,
    showControls,
    initialPage,
    onChange,
  });

  return (
    <div className='flex flex-nowrap items-center'>
      {range.map((item) => {
        const isActive = item === activePage;
        if (item === PaginationItemType.DOTS) {
          return (
            <span className='size-10 flex items-center justify-center' key={item}>
              ...
            </span>
          );
        }

        if (item === PaginationItemType.PREV) {
          return (
            <Button
              key={item}
              variant='ghost'
              className='w-10 h-10 font-normal hover:bg-info-bg-2'
              onClick={previous}
              disabled={activePage <= 1}
              size={'icon'}
            >
              <ChevronLeft />
            </Button>
          );
        }

        if (item === PaginationItemType.NEXT) {
          return (
            <Button
              key={item}
              variant='ghost'
              className='w-10 h-10 font-normal hover:bg-info-bg-2'
              onClick={next}
              disabled={activePage >= total}
              size={'icon'}
            >
              <ChevronRight />
            </Button>
          );
        }
        return (
          <Button
            key={item}
            variant='ghost'
            className={clsx(
              'w-10 h-10 font-normal hover:bg-info-bg-2',
              isActive && 'text-primary !opacity-100 bg-info-bg-2'
            )}
            onClick={() => setPage(item)}
            disabled={isActive}
            size={'icon'}
          >
            {item}
          </Button>
        );
      })}
    </div>
  );
};

export default Pagination;

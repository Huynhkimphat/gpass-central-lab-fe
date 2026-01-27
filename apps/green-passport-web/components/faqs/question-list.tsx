'use client';

import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { startTransition, use, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { sendGTMEvent } from '@next/third-parties/google';
import clsx from 'clsx';
import { SearchIcon } from 'lucide-react';
import { useOnClickOutside } from 'usehooks-ts';

import { GA_EVENT } from '@/lib/constants/ga-event';
import { interpolate } from '@/lib/i18n';
import { isMatching } from '@/lib/utils/common';
import { highlightSearch } from '@/lib/utils/html';
import { useI18n } from '@/providers/locale-context';
import type { FAQ } from '@/services/faqs';

import FAQAccordions from '../faqs-accordions';
import Input from '../ui/input';
import MobilePagination from '../ui/pagination/mobile-pagination';
import Pagination from '../ui/pagination/pagination';

const ITEMS_PER_PAGE = 10;
const MAX_SUGGESTIONS = 10;
const SCROLL_OFFSET_DESKTOP = 116;
const SCROLL_OFFSET_MOBILE = 88;
const DESKTOP_BREAKPOINT = 1280;

export default function QuestionList({ faqsPromise }: { faqsPromise: Promise<FAQ[]> }) {
  const faqs = use(faqsPromise);
  const { messages } = useI18n();
  const dict = messages.faqPage.faq;
  const id = useId();
  const router = useRouter();
  const searchParams = useSearchParams();

  const inputRef = useRef<HTMLInputElement>(null);
  const inputContainerRef = useRef<HTMLDivElement>(null);

  const [inputValue, setInputValue] = useState('');
  const [focused, setFocused] = useState(false);

  const query = searchParams?.get('q') ?? '';
  const page = searchParams?.get('page') ?? '1';
  const currentPage = Math.max(1, parseInt(page, ITEMS_PER_PAGE) || 1);

  const displayValue = inputValue || query;

  useEffect(() => {
    function outFocusInput(e: PointerEvent) {
      if (inputRef.current && !inputRef.current.contains(e.target as Node)) {
        inputRef.current.blur();
      }
    }
    window.addEventListener('click', outFocusInput);
    return () => window.removeEventListener('click', outFocusInput);
  }, []);

  const updateSearchParams = (query: string | null, page?: string) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());

    if (query !== null) {
      if (query.trim()) {
        newSearchParams.set('q', query.trim());
      } else {
        newSearchParams.delete('q');
      }
    }

    if (page) {
      newSearchParams.set('page', page);
    }

    startTransition(() => {
      router.push(`?${newSearchParams.toString()}`);
    });
  };

  const handleSearchSubmit = (searchTerm: string) => {
    setFocused(false);
    setInputValue('');
    inputRef.current?.blur();

    sendGTMEvent({
      event: GA_EVENT.SEARCH.SUBMIT,
      search_term: searchTerm,
    });

    updateSearchParams(searchTerm, '1');
  };

  const onKeyDownEnter = () => {
    if (!focused) return;
    handleSearchSubmit(displayValue.trim());
  };

  useOnClickOutside(inputContainerRef as RefObject<HTMLDivElement>, () => {
    setFocused(false);
  });

  const suggestions = useMemo(() => {
    const searchTerm = displayValue.trim();
    if (!searchTerm) return faqs;

    return faqs.filter(
      (faq) => isMatching(faq.question, searchTerm) || isMatching(faq.answer, searchTerm)
    );
  }, [faqs, displayValue]);

  const filteredFaqs = useMemo(() => {
    if (!query) return faqs;

    return faqs
      .filter((faq) => isMatching(faq.question, query) || isMatching(faq.answer, query))
      .map((faq) => ({
        ...faq,
        question: highlightSearch(faq.question, query),
        answer: highlightSearch(faq.answer, query),
        _rawQuestion: faq.question,
      }));
  }, [faqs, query]);

  const paginatedFaqs = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredFaqs.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredFaqs, currentPage]);

  const handlePageChange = (newPage: number) => {
    updateSearchParams(null, newPage.toString());

    setTimeout(() => {
      const inputElement = inputRef.current;
      if (!inputElement) return;

      const isDesktop = window.innerWidth >= DESKTOP_BREAKPOINT;
      const offset = isDesktop ? SCROLL_OFFSET_DESKTOP : SCROLL_OFFSET_MOBILE;
      const byTop = inputElement.getBoundingClientRect().top - offset;

      window.scrollBy({
        top: byTop,
        behavior: 'smooth',
      });
    }, 100);
  };

  return (
    <>
      <div
        ref={inputContainerRef}
        className='relative max-w-[50rem] w-full m-auto'
        onClick={() => setFocused(true)}
      >
        <Input
          value={displayValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onKeyDownEnter()}
          onClear={() => {
            setInputValue('');
            updateSearchParams('', '1');
          }}
          id={id}
          name='question-list'
          placeholder={dict.placeholder}
          clearable
          startContent={<SearchIcon className='text-neutral-500' size={20} />}
          classNames={{ root: 'w-full relative' }}
          ref={inputRef}
        />
        {focused && (
          <div
            className={clsx(
              'absolute top-[calc(100%+0.5rem)] left-0 w-full bg-white z-10',
              'rounded-lg shadow-lg px-1.5 py-1 thin-scrollbar',
              'border border-border max-h-[20rem] overflow-y-auto'
            )}
          >
            {suggestions?.length > 0 ? (
              suggestions.slice(0, MAX_SUGGESTIONS).map((suggestion) => (
                <div
                  key={suggestion.id}
                  className='py-2.5 px-2 cursor-pointer hover:bg-blue-50 text-sm md:text-base leading-[1.4] font-medium rounded-lg'
                  onClick={(e) => {
                    e.stopPropagation();
                    const questionText = suggestion._rawQuestion || suggestion.question;

                    handleSearchSubmit(questionText);
                  }}
                >
                  {suggestion.question}
                </div>
              ))
            ) : (
              <div className='text-center text-neutral-500 h-20 items-center justify-center flex'>
                {dict.noData}
              </div>
            )}
          </div>
        )}
      </div>
      <div className='h-10 md:h-12 lg:h-14'></div>
      {query ? (
        <>
          {filteredFaqs.length > 0 ? (
            <div className='flex flex-col gap-3 max-w-[50rem] w-full m-auto mb-6 md:mb-8 lg:mb-10'>
              <span className='text-sm text-neutral-500'>
                {interpolate(dict.nResult, {
                  count: filteredFaqs.length.toString(),
                })}
              </span>
              <hr className='border-t border-border' />
            </div>
          ) : (
            <div className='text-center text-neutral-500'>{dict.noData}</div>
          )}
        </>
      ) : (
        <div className='h-2 md:h-4 lg:h-6'></div>
      )}

      <div
        className={clsx(
          'flex flex-col gap-4 md:gap-5',
          'w-full m-auto',
          query ? 'max-w-[45.5rem]' : 'max-w-[52rem]'
        )}
      >
        <FAQAccordions
          value={filteredFaqs?.length === 1 ? filteredFaqs[0].id.toString() : undefined}
          faqs={paginatedFaqs}
        />
      </div>

      {filteredFaqs.length > ITEMS_PER_PAGE && (
        <>
          <div className='h-10'></div>
          <div className='w-fit m-auto hidden md:block'>
            <Pagination
              total={Math.ceil(filteredFaqs.length / ITEMS_PER_PAGE)}
              page={currentPage}
              onChange={handlePageChange}
              showControls
            />
          </div>
          <div className='w-full md:hidden'>
            <MobilePagination
              total={Math.ceil(filteredFaqs.length / ITEMS_PER_PAGE)}
              page={currentPage}
              onNext={() => handlePageChange(currentPage + 1)}
              onPrev={() => handlePageChange(currentPage - 1)}
            />
          </div>
        </>
      )}
    </>
  );
}

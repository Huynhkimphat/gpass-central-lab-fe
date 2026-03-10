'use client';

import { useCallback, useMemo } from 'react';

// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from '@dt/radix-ui/components/accordion';
import { sendGTMEvent } from '@next/third-parties/google';
import clsx from 'clsx';

import type { FAQ } from '@/services/faqs';

import { GA_EVENT } from '../_libs/constants/ga-event';

export type FAQAccordionsProps = {
  faqs: FAQ[];
  value?: string;
};

export default function FAQAccordions({ faqs, value }: FAQAccordionsProps) {
  const faqMap = useMemo(() => {
    return new Map(faqs.map((faq) => [faq.id.toString(), faq]));
  }, [faqs]);

  // Handle value changes and track GTM event synchronously
  const handleValueChange = useCallback(
    (newValue: string) => {
      if (!newValue) return;

      const question = faqMap.get(newValue);
      if (question) {
        sendGTMEvent({
          event: GA_EVENT.FAQ.VIEW,
          faq_question: question._rawQuestion ?? question.question,
        });
      }
    },
    [faqMap]
  );

  return (
    <></>
    // <Accordion
    //   type='single'
    //   collapsible
    //   className='flex flex-col gap-4 md:gap-5'
    //   value={value}
    //   onValueChange={handleValueChange}
    // >
    //   {faqs.map((faq) => {
    //     return (
    //       <AccordionItem
    //         key={faq.id}
    //         value={faq.id.toString()}
    //         className='border border-border rounded-lg last:border-b'
    //         style={{
    //           contentVisibility: 'auto',
    //           containIntrinsicSize: '0 100px',
    //         }}
    //       >
    //         <AccordionTrigger
    //           className={clsx(
    //             'px-3.5 py-5 md:p-6 hover:no-underline',
    //             'text-sm md:text-base leading-[1.4] font-semibold'
    //           )}
    //           classNames={{
    //             icon: 'text-black size-6',
    //           }}
    //         >
    //           <span dangerouslySetInnerHTML={{ __html: faq.question }} />
    //         </AccordionTrigger>
    //         <AccordionContent className='px-3.5 pt-4 pb-6 md:p-6 md:pb-8 border-t border-border'>
    //           <div
    //             className={clsx('prose-gpass prose-gpass-faq prose-neutral')}
    //             dangerouslySetInnerHTML={{ __html: faq.answer }}
    //           />
    //         </AccordionContent>
    //       </AccordionItem>
    //     );
    //   })}
    // </Accordion>
  );
}

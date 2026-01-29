import { Suspense } from 'react';

import clsx from 'clsx';

import { serverTranslation } from '@/lib/i18n.server';
import { getFaqs } from '@/services/faqs';

import { Description, Title } from '../typography';
import QuestionList from './question-list';

export default async function FAQSection() {
  const { messages, locale } = await serverTranslation();
  const dict = messages.faqPage.faq;
  const faqsPromise = getFaqs({ locale });

  return (
    <section
      className={clsx(
        'container pt-6 pb-16 md:py-24 m-auto',
        'px-var(--section-px-mobile) md:px-var(--section-px-pc)'
      )}
    >
      <div className='flex flex-col flex-2 gap-3 md:gap-4'>
        <Title
          className='text-2xl min-[22rem]:text-3xl min-[24rem]:text-[2rem] md:text-5xl leading-[1.3] text-black text-center'
          content={dict.title}
        />
        <Description
          content={dict.description}
          className=' text-neutral-600 text-sm md:text-lg leading-normal text-center'
        />
      </div>
      <div className='h-8 md:h-14'></div>
      <Suspense fallback={null}>
        <QuestionList faqsPromise={faqsPromise} />
      </Suspense>
    </section>
  );
}

import Link from 'next/link';

import { Button } from '@dt/base-ui/components/button';
import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';

import { serverTranslation } from '@/lib/i18n.server';
import { getFaqs } from '@/services/faqs';

import FAQAccordions from '../faqs-accordions';
import { SectionMarker } from '../section-marker';
import { Description, Title } from '../typography';

export default async function FAQSection() {
  const { messages, locale } = await serverTranslation();
  const dict = messages.homePage.faqs;
  const faqs = await getFaqs({ locale, limit: 5 });

  return (
    <section
      className={clsx(
        'container pt-6 pb-16 md:py-24 m-auto',
        'px-var(--section-px-mobile) md:px-var(--section-px-pc)'
      )}
    >
      <div className='flex flex-col md:flex-row gap-6'>
        <div className='flex flex-col flex-2 gap-4'>
          <SectionMarker name={dict.marker} />
          <Title
            className='text-2xl min-[22rem]:text-3xl  min-[24rem]:text-[2rem] md:text-5xl leading-[1.3] text-black'
            content={dict.title}
          />
          <Description
            content={dict.description}
            className=' text-neutral-600 text-sm md:text-lg leading-normal'
          />
        </div>
        <div className='flex-3'>
          <FAQAccordions faqs={faqs} />
          <div className='h-5 md:h-8 lg:h-10'></div>
          <Button
            className='ml-auto flex w-fit leading-[1.4] min-h-11 h-11'
            variant='link'
          >
            <Link href={'/faqs' as any} id='faq-explorer'>
              <span>{dict.seeMore}</span>
              <ArrowRight size={22} className='shrink-0 size-5' />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

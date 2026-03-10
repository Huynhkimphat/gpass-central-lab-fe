'use client';

import clsx from 'clsx';

import { Description } from '@/app/(homepage)/home/_components/typography';

const BannerSection = ({
  title,
  description,
}: {
  title: string;
  description?: string;
}) => {
  return (
    <section className='w-full max-w-screen-2xl mx-auto px-(--px-mobile) md:px-8'>
      <div
        className={clsx(
          "bg-[url('/banner-policy-section-m.png')] md:bg-[url('/banner-policy-section.png')] bg-no-repeat bg-center bg-cover",
          'rounded-3xl px-7 md:px-16 lg:px-20 py-32'
        )}
      >
        <h4 className='max-w-[50rem] mx-auto text-[32px] md:text-5xl leading-[130%] font-semibold text-white text-center'>
          {title}
        </h4>
        {description && (
          <Description
            content={description}
            className='!text-neutral-100 max-w-[50rem] mx-auto text-center mt-2 md:mt-4'
          />
        )}
      </div>
    </section>
  );
};

export default BannerSection;

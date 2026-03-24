import Image from 'next/image';

import { Description } from '@/app/(homepage)/home/_components/typography';
import { serverTranslation } from '@/lib/i18n.server';

import {
  AnimatedDescription,
  AnimatedSectionTitle,
} from '../animated/typography.animated';

export const TestimonialSection = () => {
  return (
    <>
      <MobileTestimonialSection />
      <PCTestimonialSection />
    </>
  );
};

const MobileTestimonialSection = async () => {
  const { messages } = await serverTranslation();
  const dict = messages.homePage.testimonial;
  return (
    <section className='w-full md:hidden bg-gradient-to-b from-transparent to-white/55 to-100% via-[#EFF6FF] mb-24 mt-6'>
      <div className='container px-(--section-px-mobile) flex flex-col items-center gap-6 text-center'>
        <AnimatedSectionTitle className='!text-[32px]' content={dict['title']} />
        <AnimatedDescription className='!text-gray-500' content={dict['description']} />

        <div>
          <div className='flex items-center gap-4 mt-2 justify-center'>
            <Image
              src='/green-passport/logo.png'
              alt='Green Passport Logo'
              width={127}
              height={66}
              className='object-fit'
            />
          </div>
        </div>
      </div>
    </section>
  );
};
const PCTestimonialSection = async () => {
  const { messages } = await serverTranslation();
  const dict = messages.homePage.testimonial;
  return (
    <section className='hidden py-24 md:block bg-gradient-to-b from-transparent to-white/55 to-100% via-[#EFF6FF]'>
      <div className='container px-(--section-px-pc) flex flex-col items-center gap-6 text-center'>
        <AnimatedSectionTitle className='!text-4xl' content={dict['title']} />
        <AnimatedDescription className='!text-gray-500' content={dict['description']} />
        <div className='flex items-center gap-4 mt-2'>
          <Image
            src='/green-passport/logo.png'
            alt='Gpass Logo'
            width={127}
            height={66}
            className='object-fit'
          />
        </div>
      </div>
    </section>
  );
};

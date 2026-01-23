import {
  AnimatedDescription,
  AnimatedSectionTitle,
} from '@/components/home/animated/typography.animated';
import Image from '@/components/image';
import { Description } from '@/components/typography';
import { serverTranslation } from '@/lib/i18n.server';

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
        <Image
          internalAsset
          src='/common/gpass-logo.png'
          alt='Gpass Logo'
          width={127}
          height={66}
          className='object-fit'
        />
        <AnimatedSectionTitle className='!text-[32px]' content={dict['title']} />
        <AnimatedDescription className='!text-gray-500' content={dict['description']} />

        <div>
          <div className='flex items-center gap-4 mt-2 justify-center'>
            <Image
              internalAsset
              src='/home/about-us/moac.png'
              width={100}
              height={100}
              className='object-fit'
              alt='MOAC Logo'
            />
            <Image
              internalAsset
              src='/common/logo-doa.png'
              width={100}
              height={100}
              className='object-fit'
              alt='DOA Logo'
            />
          </div>
          <Description className='!text-gray-500 mt-3' content={dict['approved']} />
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
        <Image
          internalAsset
          src='/common/gpass-logo.png'
          alt='Gpass Logo'
          width={127}
          height={66}
          className='object-fit'
        />
        <AnimatedSectionTitle className='!text-4xl' content={dict['title']} />
        <AnimatedDescription className='!text-gray-500' content={dict['description']} />
        <div className='flex items-center gap-4 mt-2'>
          <Image
            internalAsset
            src='/home/about-us/moac.png'
            width={129}
            height={129}
            className='object-fit'
            alt='MOAC Logo'
          />
          <Image
            internalAsset
            src='/common/logo-doa.png'
            width={129}
            height={129}
            className='object-fit'
            alt='DOA Logo'
          />
        </div>
        <Description className='!text-gray-500' content={dict['approved']} />
      </div>
    </section>
  );
};

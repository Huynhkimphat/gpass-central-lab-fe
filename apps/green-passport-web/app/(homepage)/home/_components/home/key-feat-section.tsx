import { CheckCircle2 } from 'lucide-react';

import { KeyFeatMarker } from '@/app/(homepage)/home/_components/key-feat-marker';
import { serverTranslation } from '@/lib/i18n.server';

import AnimatedKeyFeatureVideo from '../animated/key-feature-video-animated';
import { AnimatedSectionTitle } from '../animated/typography.animated';

export const KeyFeatureSection = async () => {
  const { messages } = await serverTranslation();
  const dict = messages.homePage.keyFeatures;

  return (
    <section
      className='w-full md:mb-40'
      id='key-features'
      data-internal-view='key-features'
    >
      <div className='container px-(--section-px-mobile) md:px-(--section-px-pc) py-8 md:py-0'>
        {/* Section Header */}
        <div className='flex gap-4 md:gap-6 mb-8 md:mb-12'>
          <KeyFeatMarker name={dict.marker1} />
          <KeyFeatMarker name={dict.marker2} />
        </div>

        {/* Main Content - Flex Layout */}
        <div className='flex flex-col lg:flex-row gap-12 lg:gap-16'>
          {/* Left Side - Key Features List */}
          <div className='flex-1'>
            <AnimatedSectionTitle content={dict.title} className='mb-8 md:mb-12' />

            {/* Features List */}
            <div className='flex flex-col gap-8'>
              {dict.features.map((feature, index) => (
                <div key={index} className='flex gap-4'>
                  {/* Check Icon */}
                  <div className='flex-shrink-0 mt-1'>
                    <div className='w-8 h-8 rounded-full bg-green-100 flex items-center justify-center'>
                      <CheckCircle2 className='w-5 h-5 text-green-600' />
                    </div>
                  </div>

                  {/* Feature Content */}
                  <div className='flex-1'>
                    <h3 className='text-lg md:text-xl font-semibold text-neutral-900 mb-2'>
                      {feature.title}
                    </h3>
                    <p className='text-sm md:text-base text-neutral-600 leading-relaxed'>
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Phone Mockup with Floating Elements */}
          <div className='flex-shrink-0 flex-1 flex justify-center lg:justify-end'>
            <AnimatedKeyFeatureVideo />
          </div>
        </div>
      </div>
    </section>
  );
};

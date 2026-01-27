'use client';

import { useEffect, useRef, useState } from 'react';

import { useInView } from 'framer-motion';

import {
  AnimatedDescription,
  AnimatedSectionTitle,
} from '@/components/home/animated/typography.animated';
import {
  AnimatePresence,
  MotionDiv,
  usePrefersReducedMotion,
} from '@/components/motion/dynamic-motion';
import { SectionMarker } from '@/components/section-marker';
import { useI18n } from '@/providers/locale-context';

export const AllInOneBenefitSection = () => {
  return (
    <div id='benefit' data-internal-view='benefit'>
      <MobileAllInOneBenefitSection />
      <PCAllInOneBenefitSection />
    </div>
  );
};

const MobileAllInOneBenefitSection = () => {
  const { messages, locale } = useI18n();
  const dict = messages.homePage['allinone-benefit'];
  const prefersReducedMotion = usePrefersReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Animation configs - disabled if user prefers reduced motion
  const containerAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { height: 0, opacity: 0 },
        animate: { height: 'auto', opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.6, ease: 'easeInOut' as const },
      };

  const imageAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -40 },
        transition: { duration: 0.6, ease: 'easeInOut' as const },
      };

  // start / stop helpers
  const startAutoRotate = () => {
    stopAutoRotate();
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % dict.benefits.length);
    }, 4000);
  };

  const stopAutoRotate = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  // handle scroll visibility
  useEffect(() => {
    if (isInView) startAutoRotate();
    else stopAutoRotate();
    return () => stopAutoRotate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView]);

  // handle click
  const handleClick = (index: number) => {
    setActiveIndex(index);
    startAutoRotate(); // reset timer
  };

  return (
    <section ref={sectionRef} className='w-full md:hidden py-16'>
      <div className='container px-[--section-px-mobile] flex flex-col items-center text-center'>
        {/* Header Section */}
        <SectionMarker name={dict.marker} />
        <AnimatedSectionTitle content={dict.title} className='mt-4 mb-4' />
        <AnimatedDescription content={dict.description} className='mb-12' />

        {/* Benefits List */}
        <div className='w-full flex flex-col gap-10 mb-8'>
          {dict.benefits.map((benefit, index) => (
            <div
              key={index}
              onClick={() => handleClick(index)}
              className={`flex flex-col items-center text-center gap-4 transition-opacity duration-500 cursor-pointer ${
                index === activeIndex ? 'opacity-100' : 'opacity-60'
              }`}
            >
              {/* Animated Image Container */}
              <AnimatePresence mode='wait'>
                {activeIndex === index && (
                  <MotionDiv
                    key={index}
                    className='relative w-full flex justify-center overflow-hidden'
                    {...containerAnimation}
                  >
                    <MotionDiv {...imageAnimation}>
                      <img
                        src={`/home/benefit/benefit-${index + 1}-mobile-${locale}.png`}
                        alt={benefit.title}
                        width={375}
                        height={400}
                        className='w-full max-w-[375px] h-auto object-contain'
                      />
                    </MotionDiv>
                  </MotionDiv>
                )}
              </AnimatePresence>

              {/* Line Indicator */}
              <div
                className={`h-1 w-full rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />

              {/* Text */}
              <h3
                className={`text-xl font-semibold ${
                  index === activeIndex ? 'text-blue-700' : 'text-neutral-900'
                }`}
              >
                {benefit.title}
              </h3>
              <p className='text-base text-neutral-600 leading-relaxed max-w-md'>
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
const PCAllInOneBenefitSection = () => {
  const { messages, locale } = useI18n();
  const dict = messages.homePage['allinone-benefit'];
  const prefersReducedMotion = usePrefersReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Animation configs - disabled if user prefers reduced motion
  const imageAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -50 },
        transition: { duration: 0.6, ease: 'easeInOut' as const },
      };

  // Function to start auto-rotation
  const startAutoRotate = () => {
    stopAutoRotate();
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % dict.benefits.length);
    }, 4000);
  };

  // Function to stop rotation
  const stopAutoRotate = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  // Watch in-view changes
  useEffect(() => {
    if (isInView) startAutoRotate();
    else stopAutoRotate();
    return () => stopAutoRotate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView]);

  // Handle click — set index & reset interval
  const handleClick = (index: number) => {
    setActiveIndex(index);
    startAutoRotate(); // restart interval timer
  };

  return (
    <section ref={sectionRef} className='hidden md:block py-24 allinone-benefit-section'>
      <div className='container px-[--section-px-pc] flex flex-col items-center justify-center text-center'>
        {/* Header Section */}
        <SectionMarker name={dict.marker} />
        <AnimatedSectionTitle content={dict.title} className='mt-4 mb-4' />
        <AnimatedDescription content={dict.description} className='mb-16 max-w-4xl' />

        {/* Phone Mockup Image - Animate when active item changes */}
        <div className='w-full flex justify-center mb-16 relative overflow-hidden h-[512px] max-w-[1216px]'>
          <AnimatePresence mode='wait'>
            <MotionDiv key={activeIndex} {...imageAnimation}>
              <img
                src={`/home/benefit/benefit-${activeIndex + 1}-pc-${locale}.png`}
                alt={dict.benefits[activeIndex].title}
                className='w-full h-auto object-contain absolute top-0 left-0'
              />
            </MotionDiv>
          </AnimatePresence>
        </div>

        {/* Benefits Grid with Line Indicator */}
        <div className='w-full max-w-[1216px]'>
          {/* Horizontal Line Container */}
          <div className='relative mb-12'>
            <div className='grid grid-cols-3'>
              {dict.benefits.map((_, index) => (
                <div key={index} className='flex justify-center'>
                  <MotionDiv
                    layout={!prefersReducedMotion}
                    className={`h-1 w-full rounded-full transition-colors duration-300 ${
                      index === activeIndex ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Benefits Content Grid (clickable) */}
          <div className='grid grid-cols-3 gap-8'>
            {dict.benefits.map((benefit, index) => (
              <div
                key={index}
                onClick={() => handleClick(index)}
                className={`flex flex-col items-center text-center gap-4 transition-opacity duration-500 cursor-pointer ${
                  index === activeIndex ? 'opacity-100' : 'opacity-60'
                }`}
              >
                <h3
                  className={`text-xl font-semibold ${
                    index === activeIndex ? 'text-blue-700' : 'text-neutral-900'
                  }`}
                >
                  {benefit.title}
                </h3>
                <p className='text-base text-neutral-600 leading-relaxed'>
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

'use client';

import Image from 'next/image';
import { startTransition, useEffect, useRef, useState } from 'react';

import { Tabs, TabsList, TabsTrigger } from '@dt/base-ui/components/tabs';
import clsx from 'clsx';
import { useDebouncedCallback } from 'use-debounce';

import { Check } from '@/app/(homepage)/home/_components/icons';
import { StakeholderBenefitSectionItem } from '@/lib/types/stakeholder-benefit.types';
import { useI18n } from '@/providers/locale-context';

import {
  AnimatedDescription,
  AnimatedSectionTitle,
} from '../animated/typography.animated';
import { SectionMarker } from '../section-marker';

const scrollIntoSection = (id: string) => {
  const offset = 100; // due to fixed header and nav
  const element = document.getElementById(id);
  if (!element) {
    return;
  }
  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - offset;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  });
};

const benefitSectionData = (dict: any): StakeholderBenefitSectionItem => ({
  marker: dict.marker,
  title: dict.title,
  description: dict.description,
  stakeholders: [
    {
      id: 'farmer',
      iconSrc: '/roles/farmer.svg',
      image: '/home/stakeholders/gpass-benefit-farmer.png',
      alt: 'Gpass Benefit for Farmers',
      title: dict.farmer.title,
      fullTitle: dict.farmer.fullTitle,
      descriptions: dict.farmer.descriptions,
      extra: dict.farmer.extra,
    },
    {
      id: 'packing-house',
      iconSrc: '/roles/packing-house.svg',
      image: '/home/stakeholders/gpass-benefit-packing-house.png',
      alt: 'Gpass Benefit for Packing Houses',
      title: dict.packingHouse.title,
      fullTitle: dict.packingHouse.fullTitle,
      descriptions: dict.packingHouse.descriptions,
    },
    {
      id: 'government',
      iconSrc: '/roles/partner.svg',
      image: '/home/stakeholders/gpass-benefit-government.png',
      alt: 'Gpass Benefit for Government',
      title: dict.government.title,
      fullTitle: dict.government.fullTitle,
      descriptions: dict.government.descriptions,
    },
  ],
});

export const StakeHolderBenefitSection = () => {
  const { messages } = useI18n();
  const dict = messages.homePage['stakeholder-benefit'];

  const item = benefitSectionData(dict);

  return (
    <>
      <MobileStakeHolderBenefitSection item={item} />
      <PCStakeHolderBenefitSection item={item} />
    </>
  );
};

const MobileStakeHolderBenefitSection = ({
  item,
}: {
  item: StakeholderBenefitSectionItem;
}) => {
  const [activeTab, setActiveTab] = useState('farmer');

  const updateHash = useDebouncedCallback(() => {
    const nodeSections = item.stakeholders.map((tab) => document.getElementById(tab.id));
    const visibleSection = nodeSections.findLast((section) => {
      if (!section) return false;
      const top = section.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      return top <= windowHeight * 0.4;
    });
    if (visibleSection) {
      setActiveTab(visibleSection.id);
    } else {
      setActiveTab('farmer');
    }
  }, 100);

  const updateHashRef = useRef(updateHash);
  useEffect(() => {
    updateHashRef.current = updateHash;
  }, [updateHash]);

  useEffect(() => {
    const listener = () => updateHashRef.current();
    window.addEventListener('scroll', listener);
    return () => window.removeEventListener('scroll', listener);
  }, []);

  return (
    <section className='w-full md:hidden py-4'>
      <div className='container px-(--section-px-mobile) relative'>
        {/* Header */}
        <div className='flex flex-col items-center text-center mb-8'>
          <SectionMarker name={item.marker} />
          <AnimatedSectionTitle content={item.title} className='mt-4 mb-4' />
          <AnimatedDescription content={item.description} className='mb-8' />
        </div>

        {/* Tabs */}
        <div
          className={clsx(
            'px-1 mb-8 bg-white border border-border rounded-xl',
            'sticky z-1 stake-benefit-tabs',
            'duration-300 transition-all'
          )}
        >
          <Tabs
            value={activeTab}
            onValueChange={(tab) => {
              setActiveTab(tab);
              startTransition(() => {
                scrollIntoSection(tab);
              });
            }}
            className='w-full'
          >
            <TabsList
              className={clsx(
                'w-full h-auto py-1 bg-white',
                'overflow-x-auto scrollbar-hide snap-x snap-mandatory',
                'justify-between flex-nowrap flex'
              )}
            >
              {item.stakeholders.length &&
                item.stakeholders.map((value) => (
                  <TabsTrigger
                    key={value.id}
                    value={value.id}
                    className='flex-1 text-sm py-3 data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600'
                  >
                    {value.title}
                  </TabsTrigger>
                ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Content - All Items Displayed */}
        <div className='flex flex-col gap-12'>
          {item.stakeholders.length &&
            item.stakeholders.map((value) => (
              <div id={value.id} key={value.id} className='flex flex-col gap-6'>
                {/* Image */}
                <div className='w-full rounded-2xl overflow-hidden'>
                  <Image
                    src={value.image}
                    alt={value.alt}
                    width={375}
                    height={250}
                    className='w-full h-auto object-cover'
                  />
                </div>

                {/* Icon */}
                <div className='flex justify-start items-center gap-4'>
                  <div className='w-8 h-8 flex items-center justify-center'>
                    <Image
                      src={value.iconSrc}
                      alt={value.title}
                      width={32}
                      height={32}
                      className='w-full h-auto object-cover'
                    />
                  </div>
                  <span className='text-xl font-semibold text-neutral-900'>
                    {value.fullTitle}
                  </span>
                </div>

                {/* Descriptions */}
                <div className='flex flex-col gap-4 p-4'>
                  {value.descriptions.map((desc, index) => (
                    <div key={index} className='flex gap-3'>
                      <div className='flex-shrink-0 mt-1 bg-gray-200 rounded-full p-1 w-7 h-7 flex items-center justify-center'>
                        <Check size={14} className='flex-shrink-0 text-green-500' />
                      </div>
                      <p className='text-sm text-neutral-600 leading-relaxed'>{desc}</p>
                    </div>
                  ))}
                </div>

                {/* Extra Section (Farmers only) */}
                {value.extra && (
                  <div className='mt-6'>
                    <h3 className='text-lg font-semibold text-green-600 mb-4'>
                      {value.extra.title}
                    </h3>
                    <div className='flex flex-col gap-4'>
                      {value.extra.benefits.map((benefit, index) => (
                        <div
                          key={index}
                          className='relative border-l-2 border-green-500 pl-4 py-4 pr-4 rounded-lg bg-gradient-to-r from-green-50 to-green-50/0'
                        >
                          <h4 className='text-base font-semibold text-green-500 mb-1'>
                            {benefit.title}
                          </h4>
                          <p className='text-sm text-neutral-600 leading-relaxed'>
                            {benefit.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

const PCStakeHolderBenefitSection = ({
  item,
}: {
  item: StakeholderBenefitSectionItem;
}) => {
  return (
    <section className='hidden md:block py-24 stakeholder-benefit-section'>
      <div className='container px-(--section-px-pc)'>
        {/* Header */}
        <div className='flex flex-col items-center text-center mb-12'>
          <SectionMarker name={item.marker} />
          <AnimatedSectionTitle content={item.title} className='mt-4 mb-4' />
          <AnimatedDescription content={item.description} className='mb-12 max-w-3xl' />
        </div>

        {/* Content - All Items Displayed */}
        <div className='flex flex-col gap-16'>
          {item.stakeholders.length &&
            item.stakeholders.map((value) => (
              <div key={value.id} className='flex gap-12 items-start'>
                {/* Left Side - Image */}
                <div className='flex-shrink-0'>
                  <div className='w-[554px] rounded-2xl overflow-hidden'>
                    <Image
                      src={value.image}
                      alt={value.alt}
                      width={554}
                      height={320}
                      className='w-full h-auto object-cover'
                    />
                  </div>

                  {/* Extra Section (Farmers only) */}
                  {value.extra && (
                    <div className='mt-6 w-[554px]'>
                      <h3 className='text-xl font-semibold text-green-600 mb-6'>
                        {value.extra.title}
                      </h3>
                      <div className='grid grid-cols-2 gap-4'>
                        {value.extra.benefits.map((benefit, index) => (
                          <div
                            key={index}
                            className={`relative border-l-2 border-green-500 pl-4 py-4 pr-4 rounded-lg bg-gradient-to-r from-green-50 to-green-50/0 ${
                              index === 0 ? 'row-span-2' : ''
                            }`}
                          >
                            <h4 className='text-base font-semibold text-green-500 mb-2'>
                              {benefit.title}
                            </h4>
                            <p className='text-sm text-neutral-600 leading-relaxed'>
                              {benefit.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Side - Content */}
                <div className='flex-1'>
                  {/* Icon */}
                  <div className='flex justify-start items-center gap-4 mb-6'>
                    <div className='w-8 h-8 flex items-center justify-center'>
                      <Image
                        src={value.iconSrc}
                        alt={value.title}
                        width={32}
                        height={32}
                        className='w-full h-auto object-cover'
                      />
                    </div>
                    <span className='text-xl font-semibold text-neutral-900'>
                      {value.fullTitle}
                    </span>
                  </div>

                  {/* Descriptions */}
                  <div className='flex flex-col gap-6 p-6'>
                    {value.descriptions.map((desc, index) => (
                      <div key={index} className='flex gap-4'>
                        <div className='flex-shrink-0 mt-1 bg-gray-200 rounded-full p-1 w-7 h-7 flex items-center justify-center'>
                          <Check
                            size={14}
                            className='flex-shrink-0 text-green-500'
                          />{' '}
                        </div>
                        <p className='text-base text-neutral-600 leading-relaxed'>
                          {desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC } from 'react';

import SocialItems from './social-items';

export const quickLinkItems = [
  {
    key: 'keyFeatures',
    link: '#key-features',
  },
  {
    key: 'aboutUs',
    link: '#about',
  },
  {
    key: 'benefits',
    link: '#benefit',
  },
];

export const supportItems = [
  {
    key: 'howGpassWorks',
    link: '#how-gpass-works',
  },
  {
    key: 'socialMedia',
    link: '#social-media',
  },
];

const line = '@propass-support';

interface FooterProps {
  footerDict: {
    content: string;
    quickLinks: string;
    support: string;
    contactInfo: string;
    copyright: string;
    cookies: string;
    terms: string;
    privacy: string;
    poweredBy: string;
  };
  navigationDict: Record<string, string>;
}

export const Footer: FC<FooterProps> = ({ footerDict, navigationDict }) => {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  return (
    <footer className='px-(--px-mobile) md:px(--px-pc) pt-[64px] pb-[48px] bg-neutral-50 mb-20 md:mb-0'>
      <section className='container flex flex-col gap-10 xl:flex-row'>
        <div className='flex-1'>
          <Link href={'/' as any}>
            <Image
              priority
              unoptimized
              width={127}
              height={73}
              style={{
                objectFit: 'contain',
                cursor: 'pointer',
              }}
              src='/logo-mobile.png'
              alt='DOA Logo'
            />
          </Link>
          <p className='text-neutral-500 mt-4 w-full lg:w-[276px]'>
            {footerDict.content}
          </p>
          <SocialItems />
        </div>
        <div className='flex flex-wrap gap-3 mt-6'>
          <ol className='md:w-[240px]'>
            <h6 className='text-neutral-700 font-medium text-sm mb-4'>
              {footerDict.quickLinks}
            </h6>
            {quickLinkItems.map((item) => (
              <li key={item.key} className='not-last:mb-3'>
                {item?.link ? (
                  <Link
                    href={isHomePage ? item.link : (`/${item.link}` as any)}
                    prefetch
                    className='text-neutral-600'
                  >
                    {navigationDict[item.key as keyof typeof navigationDict]}
                  </Link>
                ) : (
                  <p className='text-neutral-600'>
                    {navigationDict[item.key as keyof typeof navigationDict]}
                  </p>
                )}
              </li>
            ))}
          </ol>
          <ol className='ml-auto md:ml-0 md:w-[240px]'>
            <h6 className='text-neutral-700 font-medium text-sm mb-4'>
              {footerDict.support}
            </h6>
            {supportItems.map((item) => (
              <li key={item.key} className='not-last:mb-3'>
                {item?.link ? (
                  <Link
                    href={isHomePage ? item.link : (`/${item.link}` as any)}
                    prefetch
                    className='text-neutral-600'
                  >
                    {navigationDict[item.key as keyof typeof navigationDict]}
                  </Link>
                ) : (
                  <p className='text-neutral-600'>
                    {navigationDict[item.key as keyof typeof navigationDict]}
                  </p>
                )}
              </li>
            ))}
          </ol>
          <ol className='mt-4 lg:mt-0'>
            <h6 className='text-neutral-700 font-medium text-sm mb-4'>
              {footerDict.contactInfo}
            </h6>
            <li className='flex items-center gap-4'>
              <Image
                src='/line.svg'
                width={24}
                height={24}
                alt='email'
                className='w-[24px] h-[24px]'
              />
              <a
                href='https://line.me/R/ti/p/%40469qqghi'
                target='_blank'
                className='text-neutral-600'
              >
                @propass-support
              </a>
            </li>
          </ol>
        </div>
      </section>
      <hr className='mt-12 md:mt-16' />
      <section className='container'>
        <div className='flex gap-4 flex-col items-center mt-8 md:flex-row-reverse md:justify-between md:mt-6'>
          <div className='text-sm text-neutral-500 capitalize inline-flex gap-12'>
            <a id='cookies-btn' href={'/cookies'}>
              {footerDict.cookies}
            </a>
            <a id='terms-btn' href={'/terms-and-conditions'}>
              {footerDict.terms}
            </a>
            <a id='privacy-btn' href={'/privacy'}>
              {footerDict.privacy}
            </a>
          </div>
          <div className='flex items-center gap-4'>
            <small className='text-neutral-500 pr-2'>{footerDict.poweredBy}</small>
            <Image
              src='/common/logo-bks.png'
              width={85}
              height={23}
              alt='Logo BKS'
              className='w-[85px] h-[23px]'
            />
          </div>
        </div>
      </section>
    </footer>
  );
};

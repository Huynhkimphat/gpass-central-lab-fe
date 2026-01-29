'use client';

import dynamic from 'next/dynamic';
import { FC } from 'react';

import { MobileHeader as MobileHeaderComponent } from './header/mobile-header';
import { PCHeader } from './header/pc-header';

const MobileHeader = dynamic(() => Promise.resolve({ default: MobileHeaderComponent }), {
  ssr: false,
});

export const Header: FC = () => {
  return (
    <>
      <MobileHeader />
      <PCHeader />
    </>
  );
};

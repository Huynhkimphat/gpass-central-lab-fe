import dynamic from 'next/dynamic';
import { FC } from 'react';

import { PCHeader } from './header/pc-header';

const MobileHeader = dynamic(() =>
  import('./header/mobile-header').then((mod) => mod.MobileHeader)
);

export const Header: FC = () => {
  return (
    <>
      <MobileHeader />
      <PCHeader />
    </>
  );
};

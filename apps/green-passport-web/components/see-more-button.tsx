import Link from 'next/link';
import { FC } from 'react';

import Image from './image';
import { Button } from './ui/button';

type Props = {
  title: string;
  link: string;
};

export const SeeMoreButton: FC<Props> = ({ title, link }) => {
  return (
    <Link href={link as any}>
      <Button variant='link' className='h-10 rounded-lg text-base font-bold'>
        {title}
        <Image
          internalAsset
          src='/arrow-right.svg'
          width={22}
          height={22}
          className='object-fit w-[22px] h-[22px]'
          alt='Hero'
        />
      </Button>
    </Link>
  );
};

import Link from 'next/link';
import { FC } from 'react';

import Image from './image';
import { Button } from './ui/button';

const link = '#';

type Props = {
  title?: string;
};

export const GetStartedButton: FC<Props> = async ({ title }) => {
  return (
    <Link href={link}>
      <Button className='h-12 rounded-4xl pl-6 py-1 pr-1 gap-3 text-base font-normal'>
        {title}
        <Image
          internalAsset
          src='/arrow-right-circle.svg'
          width={40}
          height={40}
          className='object-fit w-[40px] h-[40px]'
          alt='Hero'
        />
      </Button>
    </Link>
  );
};

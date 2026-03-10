import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

import { Button } from '@dt/base-ui/components/button';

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

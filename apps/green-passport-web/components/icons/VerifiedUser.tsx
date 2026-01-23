'use client';

import { useId } from 'react';
import type { FC } from 'react';

import type { IconProps } from './type';

export const VerifiedUser: FC<IconProps> = ({ width, height, size = 24, ...rest }) => {
  const id = useId();
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width || size}
      height={height || size}
      viewBox='0 0 28 28'
      fill='none'
      {...rest}
    >
      <mask
        id={`mask0_511_38661_${id}`}
        style={{ maskType: 'alpha' }}
        maskUnits='userSpaceOnUse'
        x={0}
        y={0}
        width={28}
        height={28}
      >
        <rect width={28} height={28} fill='currentColor' />
      </mask>
      <g mask={`url(#mask0_511_38661_${id})`}>
        <path
          d='M12.775 18.1418L19.3667 11.5502L17.7042 9.88766L12.775 14.8168L10.325 12.3668L8.66252 14.0293L12.775 18.1418ZM14 25.6668C11.2972 24.9863 9.06599 23.4356 7.30627 21.0147C5.54655 18.5939 4.66669 15.9057 4.66669 12.9502V5.8335L14 2.3335L23.3334 5.8335V12.9502C23.3334 15.9057 22.4535 18.5939 20.6938 21.0147C18.934 23.4356 16.7028 24.9863 14 25.6668ZM14 23.2168C16.0222 22.5752 17.6945 21.2918 19.0167 19.3668C20.3389 17.4418 21 15.3029 21 12.9502V7.43766L14 4.81266L7.00002 7.43766V12.9502C7.00002 15.3029 7.66113 17.4418 8.98335 19.3668C10.3056 21.2918 11.9778 22.5752 14 23.2168Z'
          fill='currentColor'
        />
      </g>
    </svg>
  );
};

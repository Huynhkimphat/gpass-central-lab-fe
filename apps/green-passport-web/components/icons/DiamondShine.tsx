'use client';

import { useId } from 'react';
import type { FC } from 'react';

import type { IconProps } from './type';

export const DiamondShine: FC<IconProps> = ({ width, height, size = 24, ...rest }) => {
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
        id={`mask0_511_38646_${id}`}
        style={{ maskType: 'alpha' }}
        maskUnits='userSpaceOnUse'
        x={0}
        y={0}
        width={28}
        height={28}
      >
        <rect width={28} height={28} fill='currentColor' />
      </mask>
      <g mask={`url(#mask0_511_38646_${id})`}>
        <path
          d='M14 25.6668L3.5 15.2835L9.33334 8.16683H18.6667L24.5 15.2835L14 25.6668ZM5.3375 8.16683L2.85834 5.68766L4.52084 4.05433L7 6.5335L5.3375 8.16683ZM12.8333 5.8335V2.3335H15.1667V5.8335H12.8333ZM22.6042 8.16683L20.9417 6.50433L23.4208 4.02516L25.0833 5.68766L22.6042 8.16683ZM14 22.4002L20.125 16.3335H7.875L14 22.4002ZM10.4417 10.5002L7.55417 14.0002H20.4458L17.5583 10.5002H10.4417Z'
          fill='currentColor'
        />
      </g>
    </svg>
  );
};

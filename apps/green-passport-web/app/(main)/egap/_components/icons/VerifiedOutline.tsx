'use client';

import { useId } from 'react';
import type { FC } from 'react';

import type { IconProps } from './type';

export const VerifiedOutline: FC<IconProps> = ({ width, height, size = 24, ...rest }) => {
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
        id={`mask0_511_38670_${id}`}
        style={{ maskType: 'alpha' }}
        maskUnits='userSpaceOnUse'
        x={0}
        y={0}
        width={28}
        height={28}
      >
        <rect width={28} height={28} fill='currentColor' />
      </mask>
      <g mask={`url(#mask0_511_38670_${id})`}>
        <path
          d='M10.0333 26.25L7.81666 22.5167L3.61666 21.5833L4.02499 17.2667L1.16666 14L4.02499 10.7333L3.61666 6.41667L7.81666 5.48333L10.0333 1.75L14 3.44167L17.9667 1.75L20.1833 5.48333L24.3833 6.41667L23.975 10.7333L26.8333 14L23.975 17.2667L24.3833 21.5833L20.1833 22.5167L17.9667 26.25L14 24.5583L10.0333 26.25ZM11.025 23.275L14 21.9917L17.0333 23.275L18.6667 20.475L21.875 19.7167L21.5833 16.45L23.7417 14L21.5833 11.4917L21.875 8.225L18.6667 7.525L16.975 4.725L14 6.00833L10.9667 4.725L9.33332 7.525L6.12499 8.225L6.41666 11.4917L4.25832 14L6.41666 16.45L6.12499 19.775L9.33332 20.475L11.025 23.275ZM12.775 18.1417L19.3667 11.55L17.7333 9.85833L12.775 14.8167L10.2667 12.3667L8.63332 14L12.775 18.1417Z'
          fill='currentColor'
        />
      </g>
    </svg>
  );
};

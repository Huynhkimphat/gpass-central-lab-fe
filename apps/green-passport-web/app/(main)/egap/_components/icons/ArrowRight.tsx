import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number;
  fill?: string;
};
const ArrowRight = ({ size = 24, width, height, ...props }: IconProps) => {
  return (
    <svg
      width={width || size}
      height={height || size}
      viewBox='0 0 22 22'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <mask
        id='mask0_1360_314'
        style={{ maskType: 'alpha' }}
        maskUnits='userSpaceOnUse'
        x={0}
        y={0}
        width={22}
        height={22}
      >
        <rect width={22} height={22} fill='#D9D9D9' />
      </mask>
      <g mask='url(#mask0_1360_314)'>
        <path
          d='M14.8269 11.9166H3.6665V10.0833H14.8269L9.69359 4.94996L10.9998 3.66663L18.3332 11L10.9998 18.3333L9.69359 17.05L14.8269 11.9166Z'
          fill='currentColor'
        />
      </g>
    </svg>
  );
};

export default ArrowRight;

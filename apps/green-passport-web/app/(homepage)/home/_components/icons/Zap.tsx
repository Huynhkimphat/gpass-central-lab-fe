import type { FC } from 'react';

import type { IconProps } from './type';

export const Zap: FC<IconProps> = ({ width, height, size = 24, ...rest }) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width || size}
      height={height || size}
      viewBox='0 0 28 28'
      fill='none'
      {...rest}
    >
      <path
        d='M15.0673 3L5.56133 14.7566C5.18905 15.2171 5.00291 15.4473 5.00006 15.6417C4.99759 15.8107 5.07067 15.9715 5.19824 16.0778C5.34498 16.2 5.63574 16.2 6.21727 16.2H14L12.9327 25L22.4387 13.2434C22.811 12.7829 22.9971 12.5527 22.9999 12.3583C23.0024 12.1893 22.9293 12.0285 22.8018 11.9222C22.655 11.8 22.3643 11.8 21.7827 11.8H14L15.0673 3Z'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

import type { FC } from 'react';

import type { IconProps } from './type';

export const Check: FC<IconProps> = ({ width, height, size = 15, ...props }) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width || size}
      height={height || size}
      viewBox='0 0 15 13'
      fill='none'
      {...props}
    >
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M13.3482 0.62169L4.99487 8.68336L2.7782 6.31502C2.36987 5.93002 1.7282 5.90669 1.26154 6.23336C0.806537 6.57169 0.678203 7.16669 0.958203 7.64502L3.5832 11.915C3.83987 12.3117 4.2832 12.5567 4.78487 12.5567C5.2632 12.5567 5.7182 12.3117 5.97487 11.915C6.39487 11.3667 14.4099 1.81169 14.4099 1.81169C15.4599 0.738356 14.1882 -0.206643 13.3482 0.610023V0.62169Z'
        fill='currentColor'
      />
    </svg>
  );
};

'use client';

import { useId } from 'react';
import type { FC } from 'react';

import type { IconProps } from '../type';

export const BookmarkStar: FC<IconProps> = ({ width, height, size = 24, ...rest }) => {
  const id = useId();
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width ?? size}
      height={height ?? size}
      viewBox='0 0 57 56'
      fill='none'
      {...rest}
    >
      <mask
        id={`mask0_511_38709_${id}`}
        style={{ maskType: 'alpha' }}
        maskUnits='userSpaceOnUse'
        x={0}
        y={0}
        width={57}
        height={56}
      >
        <rect x='0.402344' width={56} height={56} fill='#D9D9D9' />
      </mask>
      <g mask={`url(#mask0_511_38709_${id})`}>
        <g
          clipPath={`url(#paint0_angular_511_38709_clip_path_${id})`}
          data-figma-skip-parse='true'
        >
          <g transform='matrix(0 0.021 -0.0163333 0 28.4021 28)'>
            <foreignObject x='-1003.06' y='-1003.06' width='2006.12' height='2006.12'>
              <div
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                xmlns='http://www.w3.org/1999/xhtml'
                style={{
                  background:
                    'conic-gradient(from 90deg,rgba(59, 130, 246, 1) 0deg,rgba(29, 78, 216, 1) 360deg)',
                  height: '100%',
                  width: '100%',
                  opacity: 1,
                }}
              />
            </foreignObject>
          </g>
        </g>
        <path
          d='M23.0937 32.6667L28.4021 29.4583L33.7104 32.6667L32.3104 26.6L36.9771 22.575L30.8521 22.05L28.4021 16.3333L25.9521 22.05L19.8271 22.575L24.4937 26.6L23.0937 32.6667ZM12.0687 49V11.6667C12.0687 10.3833 12.5257 9.28472 13.4396 8.37083C14.3534 7.45694 15.4521 7 16.7354 7H40.0687C41.3521 7 42.4507 7.45694 43.3646 8.37083C44.2784 9.28472 44.7354 10.3833 44.7354 11.6667V49L28.4021 42L12.0687 49Z'
          data-figma-gradient-fill='{"type":"GRADIENT_ANGULAR","stops":[{"color":{"r":0.23137255012989044,"g":0.50980395078659058,"b":0.96470588445663452,"a":1.0},"position":0.0},{"color":{"r":0.11372549086809158,"g":0.30588236451148987,"b":0.84705883264541626,"a":1.0},"position":1.0}],"stopsVar":[{"color":{"r":0.23137255012989044,"g":0.50980395078659058,"b":0.96470588445663452,"a":1.0},"position":0.0},{"color":{"r":0.11372549086809158,"g":0.30588236451148987,"b":0.84705883264541626,"a":1.0},"position":1.0}],"transform":{"m00":2.0002564464797687e-15,"m01":-32.666664123535156,"m02":44.735389709472656,"m10":42.0,"m11":2.5717584698381913e-15,"m12":7.0},"opacity":1.0,"blendMode":"NORMAL","visible":true}'
        />
      </g>
      <defs>
        <clipPath id={`paint0_angular_511_38709_clip_path_${id}`}>
          <path d='M23.0937 32.6667L28.4021 29.4583L33.7104 32.6667L32.3104 26.6L36.9771 22.575L30.8521 22.05L28.4021 16.3333L25.9521 22.05L19.8271 22.575L24.4937 26.6L23.0937 32.6667ZM12.0687 49V11.6667C12.0687 10.3833 12.5257 9.28472 13.4396 8.37083C14.3534 7.45694 15.4521 7 16.7354 7H40.0687C41.3521 7 42.4507 7.45694 43.3646 8.37083C44.2784 9.28472 44.7354 10.3833 44.7354 11.6667V49L28.4021 42L12.0687 49Z' />
        </clipPath>
      </defs>
    </svg>
  );
};

export default BookmarkStar;

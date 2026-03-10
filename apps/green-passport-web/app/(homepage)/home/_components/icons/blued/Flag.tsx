'use client';

import { useId } from 'react';
import type { FC } from 'react';

import type { IconProps } from '../type';

export const Flag: FC<IconProps> = ({ width, height, size = 24, ...rest }) => {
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
        id={`mask0_511_38701_${id}`}
        style={{ maskType: 'alpha' }}
        maskUnits='userSpaceOnUse'
        x={0}
        y={0}
        width={57}
        height={56}
      >
        <rect x='0.402344' width={56} height={56} fill='#D9D9D9' />
      </mask>
      <g mask={`url(#mask0_511_38701_${id})`}>
        <g
          clipPath={`url(#paint0_angular_511_38701_clip_path_${id})`}
          data-figma-skip-parse='true'
        >
          <g transform='matrix(0 0.0198333 -0.0175 0 29.5687 29.1668)'>
            <foreignObject x='-1002.86' y='-1002.86' width='2005.71' height='2005.71'>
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
          d='M14.0687 49.0002C12.9642 49.0002 12.0687 48.1047 12.0687 47.0002V9.3335H33.0687L34.0021 14.0002H45.0687C46.1733 14.0002 47.0687 14.8956 47.0687 16.0002V35.3335C47.0687 36.4381 46.1733 37.3335 45.0687 37.3335H30.7354L29.8021 32.6668H16.7354V47.0002C16.7354 48.1047 15.84 49.0002 14.7354 49.0002H14.0687Z'
          data-figma-gradient-fill='{"type":"GRADIENT_ANGULAR","stops":[{"color":{"r":0.23137255012989044,"g":0.50980395078659058,"b":0.96470588445663452,"a":1.0},"position":0.0},{"color":{"r":0.11372549086809158,"g":0.30588236451148987,"b":0.84705883264541626,"a":1.0},"position":1.0}],"stopsVar":[{"color":{"r":0.23137255012989044,"g":0.50980395078659058,"b":0.96470588445663452,"a":1.0},"position":0.0},{"color":{"r":0.11372549086809158,"g":0.30588236451148987,"b":0.84705883264541626,"a":1.0},"position":1.0}],"transform":{"m00":2.1431320581984927e-15,"m01":-35.0,"m02":47.06872558593750,"m10":39.666664123535156,"m11":2.4288828581194672e-15,"m12":9.333496093750},"opacity":1.0,"blendMode":"NORMAL","visible":true}'
        />
      </g>
      <defs>
        <clipPath id={`paint0_angular_511_38701_clip_path_${id}`}>
          <path d='M14.0687 49.0002C12.9642 49.0002 12.0687 48.1047 12.0687 47.0002V9.3335H33.0687L34.0021 14.0002H45.0687C46.1733 14.0002 47.0687 14.8956 47.0687 16.0002V35.3335C47.0687 36.4381 46.1733 37.3335 45.0687 37.3335H30.7354L29.8021 32.6668H16.7354V47.0002C16.7354 48.1047 15.84 49.0002 14.7354 49.0002H14.0687Z' />
        </clipPath>
      </defs>
    </svg>
  );
};

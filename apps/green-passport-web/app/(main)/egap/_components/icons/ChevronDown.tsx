import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number;
  fill?: string;
};
const ChevronDown = ({ size = 24, width, height, ...props }: IconProps) => {
  return (
    <svg
      focusable='false'
      aria-hidden='true'
      viewBox='0 0 24 24'
      data-testid='ArrowDropDownIcon'
      width={width ?? size}
      height={height ?? size}
      {...props}
    >
      <path d='M7 10l5 5 5-5z' fill='currentColor' />
    </svg>
  );
};

export default ChevronDown;

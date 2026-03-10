'use client';

import { ComponentType } from 'react';

import {
  MotionDiv,
  usePrefersReducedMotion,
} from '@/app/(homepage)/home/_components/motion/dynamic-motion';

const DEFAULT_INITIAL_Y = 20;
const DEFAULT_Y = 0;

type AnimationConfig = {
  delay: number;
  initialY: string | number;
  y: string | number;
  className: string;
};

export const withJumpInAnimation = <P extends object>(
  StaticComponent: ComponentType<P>,
  config?: Partial<AnimationConfig>
) => {
  const Component = (props: P) => {
    const prefersReducedMotion = usePrefersReducedMotion();

    const animationProps = prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: config?.initialY ?? DEFAULT_INITIAL_Y },
          whileInView: { opacity: 1, y: config?.y ?? DEFAULT_Y },
          viewport: { once: true },
          transition: { duration: 0.6, delay: config?.delay },
        };

    return (
      <MotionDiv {...animationProps} className={config?.className}>
        <StaticComponent {...props} />
      </MotionDiv>
    );
  };
  return Component;
};

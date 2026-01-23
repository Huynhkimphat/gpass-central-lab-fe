"use client";

import { ComponentType } from "react";
import { motion } from "framer-motion";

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
    return (
      <motion.div
        initial={{ opacity: 0, y: config?.initialY ?? DEFAULT_INITIAL_Y }}
        whileInView={{ opacity: 1, y: config?.y ?? DEFAULT_Y }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: config?.delay }}
        className={config?.className}
      >
        <StaticComponent {...props} />
      </motion.div>
    );
  };
  return Component;
};

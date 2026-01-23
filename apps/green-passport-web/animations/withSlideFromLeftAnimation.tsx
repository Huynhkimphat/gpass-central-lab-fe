"use client";

import { ComponentType } from "react";
import { motion } from "framer-motion";

const DEFAULT_INITIAL_X = -20;
const DEFAULT_X = 0;

type AnimationConfig = {
  delay: number;
  initialX: string | number;
  x: string | number;
  className: string;
};

export const withSlideFromLeftAnimation = <P extends object>(
  StaticComponent: ComponentType<P>,
  config?: Partial<AnimationConfig>
) => {
  const Component = (props: P) => {
    return (
      <motion.div
        initial={{ opacity: 0, x: config?.initialX ?? DEFAULT_INITIAL_X }}
        whileInView={{ opacity: 1, x: config?.x ?? DEFAULT_X }}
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

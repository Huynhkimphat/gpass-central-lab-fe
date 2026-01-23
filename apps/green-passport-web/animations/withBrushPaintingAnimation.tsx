"use client";

import { ComponentType } from "react";
import { Easing, motion } from "framer-motion";

const DEFAULT_DURATION = 1.2;
const DEFAULT_EASE = "easeInOut" as Easing;

type AnimationConfig = {
  duration: number;
  ease: Easing | Easing[];
  className: string;
};

export const withBrushPaintingAnimation = <P extends object>(
  StaticComponent: ComponentType<P>,
  config?: Partial<AnimationConfig>
) => {
  const Component = (props: P) => {
    return (
      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
        viewport={{ once: true }}
        transition={{
          duration: config?.duration ?? DEFAULT_DURATION,
          ease: config?.ease ?? DEFAULT_EASE,
        }}
        className={config?.className}
      >
        <StaticComponent {...props} />
      </motion.div>
    );
  };
  return Component;
};

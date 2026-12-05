import type { Transition, Variants } from "framer-motion";

/** Exact Framer spring for Hero appear & section whileInView entrances */
export const SPRING_APPEAR: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 50,
  mass: 1,
};

/** Exact Framer spring for Hero shader fade-in */
export const SPRING_SHADER: Transition = {
  type: "spring",
  duration: 2,
  bounce: 0,
};

/** Exact Framer spring for device mockup scroll/in-view transforms */
export const SPRING_TRANSFORM: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 80,
  mass: 1,
};

/** Exact Framer spring for Bottom CTA card */
export const SPRING_CTA_CARD: Transition = {
  type: "spring",
  duration: 0.4,
  bounce: 0.2,
};

/** Exact Framer tween for CTA hover/tap */
export const TWEEN_CTA: Transition = {
  type: "tween",
  duration: 0.2,
  ease: [0.27, 0, 0.51, 1],
};

/** Standard viewport trigger for scroll animations */
export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.35,
} as const;

export const VIEWPORT_CTA = {
  once: true,
  amount: 0.25,
} as const;

/** Hero staggered entrance variants (exact y & delay from __framer__appearAnimationsContent) */
export function heroAppearVariants(initialY: number, delay: number): Variants {
  return {
    hidden: { opacity: 0.001, y: initialY },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        ...SPRING_APPEAR,
        delay,
      },
    },
  };
}

/** Standard section/card reveal matching Framer Q (0s), J (0.1s), Y (0.2s) */
export function fadeUpVariants(delay = 0, initialY = 48): Variants {
  return {
    hidden: { opacity: 0, y: initialY },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        ...SPRING_APPEAR,
        delay,
      },
    },
  };
}

/** Device mockup entrance shift (64px or +-32px -> 0) */
export function deviceShiftVariants(initialY = 32): Variants {
  return {
    hidden: { opacity: 1, y: initialY },
    visible: {
      opacity: 1,
      y: 0,
      transition: SPRING_TRANSFORM,
    },
  };
}

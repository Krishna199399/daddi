// GSAP animation presets for consistent animation across the site
import type { Variants } from 'framer-motion';

// Bezier easing helpers — typed as const tuples for Framer Motion v11 compatibility
type Bezier = [number, number, number, number];

const easeOut: Bezier = [0.25, 0.1, 0.25, 1];
const easeSpring: Bezier = [0.34, 1.56, 0.64, 1];

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export const cardHoverVariants: Variants = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.03,
    y: -8,
    transition: { duration: 0.35, ease: easeOut },
  },
};

export const slideInLeftVariants: Variants = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const slideInRightVariants: Variants = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const scaleUpVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easeSpring },
  },
};

// GSAP default eases
export const EASE_OUT_EXPO = 'power4.out';
export const EASE_IN_OUT_CUBIC = 'power2.inOut';
export const EASE_ELASTIC = 'elastic.out(1, 0.5)';

// Viewport options for Framer Motion
export const VIEWPORT_ONCE = { once: true, margin: '-80px' } as const;

import type { Variants, Transition, Easing } from "framer-motion";

// AnimasterLib — custom animation presets for the portfolio
// Curated spring configs, stagger patterns, and scroll-triggered variants

export const spring = {
  snappy: { type: "spring" as const, stiffness: 400, damping: 30, mass: 0.8 },
  smooth: { type: "spring" as const, stiffness: 120, damping: 20, mass: 1 },
  bouncy: { type: "spring" as const, stiffness: 300, damping: 15, mass: 0.6 },
  gentle: { type: "spring" as const, stiffness: 80, damping: 18, mass: 1.2 },
  elastic: { type: "spring" as const, stiffness: 200, damping: 10, mass: 0.5 },
};

export const ease: Record<string, Easing> = {
  outExpo: [0.16, 1, 0.3, 1],
  outQuart: [0.25, 1, 0.5, 1],
  inOutCirc: [0.85, 0, 0.15, 1],
  outBack: [0.34, 1.56, 0.64, 1],
  smooth: [0.22, 1, 0.36, 1],
};

export const duration = {
  fast: 0.15,
  normal: 0.25,
  medium: 0.4,
  slow: 0.65,
  reveal: 0.72,
};

// Stagger helpers
export function stagger(count: number, delayStep = 0.06): Transition {
  return { staggerChildren: delayStep, delayChildren: 0.05 };
}

export function staggerItem(index: number, base = 0): Transition {
  return { delay: base + index * 0.06 };
}

// Scroll-triggered reveal variants
export const revealUp: Variants = {
  hidden: { opacity: 0, y: 60, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: duration.reveal, ease: ease.smooth },
  },
};

export const revealScale: Variants = {
  hidden: { opacity: 0, scale: 0.88, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: duration.slow, ease: ease.smooth },
  },
};

export const revealLeft: Variants = {
  hidden: { opacity: 0, x: -50, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: duration.reveal, ease: ease.smooth },
  },
};

export const revealRight: Variants = {
  hidden: { opacity: 0, x: 50, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: duration.reveal, ease: ease.smooth },
  },
};

export const revealRotate: Variants = {
  hidden: { opacity: 0, y: 40, rotateX: 15, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: { duration: duration.reveal, ease: ease.smooth },
  },
};

// Container that staggers children
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: stagger(8, 0.07),
  },
};

// Hover micro-interaction presets
export const hoverLift = {
  whileHover: { y: -6, scale: 1.02, transition: spring.snappy },
  whileTap: { scale: 0.97 },
};

export const hoverGlow = {
  whileHover: {
    boxShadow: "0 0 30px rgba(114, 219, 232, 0.3), 0 0 60px rgba(114, 219, 232, 0.1)",
    transition: { duration: 0.3 },
  },
};

export const hoverRotate = {
  whileHover: { rotate: 5, scale: 1.1, transition: spring.snappy },
  whileTap: { scale: 0.9, rotate: -3 },
};

// 3D perspective variants
export const perspective3D: Variants = {
  initial: { rotateY: -8, rotateX: 4, transformPerspective: 1200 },
  hover: {
    rotateY: 0,
    rotateX: 0,
    scale: 1.03,
    transition: spring.smooth,
  },
};

// Page transition
export const pageTransition: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5, ease: ease.outExpo } },
  exit: { opacity: 0, transition: { duration: 0.3, ease: ease.outExpo } },
};

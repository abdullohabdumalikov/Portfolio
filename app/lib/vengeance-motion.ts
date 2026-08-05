import type { Variants, Transition } from "framer-motion";

// VengeanceMotion — advanced motion presets: 3D transforms, parallax configs,
// magnetic interactions, and scroll-driven effects

// 3D tilt presets
export const tilt3D = {
  subtle: { maxTilt: 4, perspective: 1000, scale: 1.02 },
  medium: { maxTilt: 8, perspective: 800, scale: 1.04 },
  dramatic: { maxTilt: 15, perspective: 600, scale: 1.06 },
};

// Parallax speed configs (for GSAP ScrollTrigger y offsets)
export const parallax = {
  slow: { y: -80, ease: "none" },
  medium: { y: -150, ease: "none" },
  fast: { y: -250, ease: "none" },
  reverse: { y: 80, ease: "none" },
};

// 3D card flip variants
export const flip3D: Variants = {
  front: { rotateY: 0, transition: { type: "spring", stiffness: 200, damping: 20 } as Transition },
  back: { rotateY: 180, transition: { type: "spring", stiffness: 200, damping: 20 } as Transition },
};

// Scroll-linked opacity fade
export const scrollFade: Variants = {
  initial: { opacity: 1 },
  scrolled: { opacity: 0.6, transition: { duration: 0.3 } },
};

// Morphing shape variants
export const morphBlob: Variants = {
  state1: {
    borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
    transition: { duration: 8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
  },
  state2: {
    borderRadius: "70% 30% 30% 70% / 70% 70% 30% 30%",
    transition: { duration: 8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
  },
};

// Magnetic effect calculation
export function magneticOffset(
  mouseX: number,
  mouseY: number,
  rect: DOMRect,
  strength = 0.35
): { x: number; y: number } {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  return {
    x: (mouseX - centerX) * strength,
    y: (mouseY - centerY) * strength,
  };
}

// Staggered text character reveal
export function charStagger(totalChars: number, baseDelay = 0): Transition {
  return {
    staggerChildren: 0.02,
    delayChildren: baseDelay,
  };
}

export const charVariant: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

// Ripple effect origin calculation
export function rippleOrigin(
  event: React.MouseEvent<HTMLElement>,
  rect: DOMRect
): { x: string; y: string } {
  return {
    x: `${((event.clientX - rect.left) / rect.width) * 100}%`,
    y: `${((event.clientY - rect.top) / rect.height) * 100}%`,
  };
}

// Smooth number interpolation for counters
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

// 3D perspective wrapper style
export const perspectiveContainer = (perspective = 1200) => ({
  perspective: `${perspective}px`,
  transformStyle: "preserve-3d" as const,
});

"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { spring } from "../lib/animaster";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.35,
  href,
  onClick,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, spring.snappy);
  const smoothY = useSpring(y, spring.snappy);
  const scale = useMotionValue(1);
  const smoothScale = useSpring(scale, spring.snappy);

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  }

  function handleMouseEnter() {
    scale.set(1.05);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    scale.set(1);
  }

  const Component = href ? motion.a : motion.button;
  const extraProps = href ? { href, target: "_blank", rel: "noreferrer" } : { onClick };

  return (
    <Component
      ref={ref as never}
      className={className}
      style={{ x: smoothX, y: smoothY, scale: smoothScale }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      aria-label={ariaLabel}
      {...extraProps}
    >
      {children}
    </Component>
  );
}

"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { spring } from "../lib/animaster";

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  id?: string;
}

export function ParallaxSection({
  children,
  className = "",
  speed = 0.15,
  id,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed * 200, -speed * 200]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30, mass: 0.5 });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.4, 1, 1, 0.4]);

  return (
    <motion.section
      ref={ref}
      className={className}
      id={id}
      style={{ opacity }}
    >
      <motion.div style={{ y: smoothY }}>
        {children}
      </motion.div>
    </motion.section>
  );
}

// Simpler parallax for inner elements
export function ParallaxLayer({
  children,
  className = "",
  speed = 0.1,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed * 150, -speed * 150]);
  const smoothY = useSpring(y, spring.gentle);

  return (
    <motion.div ref={ref} className={className} style={{ y: smoothY }}>
      {children}
    </motion.div>
  );
}

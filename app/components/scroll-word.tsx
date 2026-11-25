"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion";

export function ScrollWord() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [58, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [72, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.1, 0.65, 1]);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      className="footer-word"
      aria-hidden="true"
      onPointerMove={onPointerMove}
      style={
        reduced
          ? undefined
          : {
              rotateX,
              y,
              opacity,
              transformPerspective: 900,
            }
      }
    >
      <span className="footer-word-base">Abdulloh</span>
      <span className="footer-word-fill">Abdulloh</span>
    </motion.div>
  );
}

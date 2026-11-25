"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion";

export function ScrollCard({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.45, 1], [11, 0, -7]);
  const rotateY = useTransform(scrollYProgress, [0, 0.45, 1], [7, 0, -7]);
  const y = useTransform(scrollYProgress, [0, 0.45, 1], [38, 0, -28]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.955, 1, 0.985]);

  return (
    <motion.a
      ref={ref}
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      style={
        reduced
          ? undefined
          : {
              rotateX,
              rotateY,
              y,
              scale,
              transformPerspective: 1500,
            }
      }
    >
      {children}
    </motion.a>
  );
}

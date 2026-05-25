"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CursorGlow() {
  const x = useMotionValue(-120);
  const y = useMotionValue(-120);
  const smoothX = useSpring(x, { stiffness: 78, damping: 25, mass: 0.5 });
  const smoothY = useSpring(y, { stiffness: 78, damping: 25, mass: 0.5 });

  useEffect(() => {
    function move(event: PointerEvent) {
      x.set(event.clientX - 95);
      y.set(event.clientY - 95);
    }

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      className="cursor-glow"
      style={{ x: smoothX, y: smoothY }}
      aria-hidden="true"
    />
  );
}

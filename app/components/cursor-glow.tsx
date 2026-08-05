"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CursorGlow() {
  const x = useMotionValue(-140);
  const y = useMotionValue(-140);
  const smoothX = useSpring(x, { stiffness: 60, damping: 20, mass: 0.6 });
  const smoothY = useSpring(y, { stiffness: 60, damping: 20, mass: 0.6 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function move(event: PointerEvent) {
      x.set(event.clientX - 140);
      y.set(event.clientY - 140);
      if (!isVisible) setIsVisible(true);
    }

    function leave() {
      setIsVisible(false);
    }

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y, isVisible]);

  return (
    <motion.div
      className="cursor-glow"
      style={{ x: smoothX, y: smoothY }}
      animate={{ opacity: isVisible ? 0.7 : 0 }}
      transition={{ duration: 0.3 }}
      aria-hidden="true"
    />
  );
}

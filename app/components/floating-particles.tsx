"use client";

import { motion, useMotionValue, useAnimationFrame } from "framer-motion";
import { useMemo } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  color: string;
}

export function FloatingParticles({ count = 30 }: { count?: number }) {
  const particles = useMemo<Particle[]>(() => {
    const colors = [
      "rgba(114, 219, 232, 0.6)",
      "rgba(239, 173, 255, 0.5)",
      "rgba(255, 255, 255, 0.3)",
    ];

    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: (i * 37 + 13) % 100,
      y: (i * 61 + 29) % 100,
      size: (i % 3) + 1,
      opacity: 0.18 + (i % 4) * 0.08,
      speed: 0.25 + (i % 5) * 0.08,
      color: colors[i % colors.length],
    }));
  }, [count]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          animate={{
            y: [0, -30, 0, 20, 0],
            x: [0, 15, -10, 5, 0],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity, p.opacity * 0.5, p.opacity],
          }}
          transition={{
            duration: 10 + p.speed * 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.id * 0.3,
          }}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: "50%",
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}

// Glowing orb that follows scroll
export function ScrollGlow() {
  const y = useMotionValue(0);

  useAnimationFrame(() => {
    y.set(window.scrollY * 0.3);
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: "50%",
        translateX: "-50%",
        y,
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(114,219,232,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

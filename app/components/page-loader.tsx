"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { spring, ease } from "../lib/animaster";

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = prev < 60 ? 12 : prev < 85 ? 6 : 3;
        return Math.min(prev + increment, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => setIsLoading(false), 400);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: ease.outExpo }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#08090a",
            gap: "32px",
          }}
        >
          {/* Animated logo mark */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotateY: 90 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ ...spring.bouncy, delay: 0.1 }}
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              border: "2px solid rgba(114, 219, 232, 0.6)",
              display: "grid",
              placeItems: "center",
              fontFamily: "'Consolas', 'Courier New', monospace",
              fontSize: "24px",
              fontWeight: 900,
              color: "#e9ffff",
              boxShadow: "0 0 40px rgba(114, 219, 232, 0.3), inset 0 0 20px rgba(114, 219, 232, 0.1)",
            }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.3 }}
            >
              AA
            </motion.span>
          </motion.div>

          {/* Progress bar */}
          <div
            style={{
              width: "200px",
              height: "2px",
              background: "rgba(255,255,255,0.06)",
              borderRadius: "999px",
              overflow: "hidden",
            }}
          >
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.15, ease: "linear" }}
              style={{
                height: "100%",
                background: "linear-gradient(90deg, #72dbe8, #efadff)",
                borderRadius: "999px",
                boxShadow: "0 0 12px rgba(114, 219, 232, 0.5)",
              }}
            />
          </div>

          {/* Loading text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            style={{
              fontFamily: "'Consolas', 'Courier New', monospace",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#5b5c61",
            }}
          >
            Loading Experience
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

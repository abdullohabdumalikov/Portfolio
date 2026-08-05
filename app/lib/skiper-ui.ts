import type { CSSProperties } from "react";

// SkiperUI — glassmorphic UI utilities, glow presets, and card styles

export const glass = {
  card: {
    background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "16px",
  } satisfies CSSProperties,

  cardHover: {
    background: "linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))",
    border: "1px solid rgba(114,219,232,0.25)",
    boxShadow: "0 8px 40px rgba(114,219,232,0.12), inset 0 1px 1px rgba(255,255,255,0.06)",
  } satisfies CSSProperties,

  nav: {
    background: "rgba(8, 9, 10, 0.78)",
    backdropFilter: "blur(24px) saturate(180%)",
    WebkitBackdropFilter: "blur(24px) saturate(180%)",
    border: "1px solid rgba(194, 245, 250, 0.12)",
  } satisfies CSSProperties,
};

export const glow = {
  cyan: {
    boxShadow: "0 0 20px rgba(114,219,232,0.25), 0 0 40px rgba(114,219,232,0.08)",
  } satisfies CSSProperties,

  violet: {
    boxShadow: "0 0 20px rgba(239,173,255,0.25), 0 0 40px rgba(239,173,255,0.08)",
  } satisfies CSSProperties,

  text: {
    textShadow: "0 0 20px rgba(114,219,232,0.4), 0 0 40px rgba(114,219,232,0.15)",
  } satisfies CSSProperties,

  border: (color = "114,219,232", opacity = 0.4) => ({
    borderColor: `rgba(${color}, ${opacity})`,
    boxShadow: `0 0 15px rgba(${color}, ${opacity * 0.5}), inset 0 0 15px rgba(${color}, ${opacity * 0.15})`,
  }),
};

// Gradient text helper
export const gradientText = (
  from = "#72dbe8",
  to = "#efadff",
  angle = 135
): CSSProperties => ({
  background: `linear-gradient(${angle}deg, ${from}, ${to})`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
});

// Animated border gradient
export const animatedBorder: CSSProperties = {
  position: "relative",
  isolation: "isolate",
};

// Magnetic hover zone sizing
export const magneticZone = {
  padding: "20px",
  margin: "-20px",
};

// Shine sweep effect CSS class name
export const SHINE_CLASS = "skiper-shine-sweep";

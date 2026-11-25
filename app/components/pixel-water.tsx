"use client";

import { useEffect, useRef } from "react";

const GAP = 7;
const ROW = 6.4;

export function PixelWater() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    const hero = host?.closest<HTMLElement>(".hero");
    if (!canvas || !host || !ctx || !hero) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let pointerX = -9999;
    let energy = 0;
    let active = false;
    let ink = "#f2f2ef";
    let accent = "#3e8bff";

    const readColors = () => {
      const style = getComputedStyle(canvas);
      const inkValue = style.getPropertyValue("--ink").trim();
      const accentValue = style.getPropertyValue("--accent").trim();
      if (inkValue) ink = inkValue;
      if (accentValue) accent = accentValue;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      if (!width || !height) return;

      const t = time / 1000;
      const base = height * 0.34;
      const amp = height * 0.06;
      const cols = Math.ceil(width / GAP);
      const boost = document.documentElement.dataset.theme === "light" ? 1.85 : 1;

      for (let col = 0; col <= cols; col++) {
        const x = col * GAP + GAP / 2;
        const nx = x / width;
        let lift =
          Math.sin(nx * 9.4 + t * 0.75) * amp * 0.55 +
          Math.sin(nx * 3.7 - t * 0.5 + 1.3) * amp * 0.45;

        if (active) {
          const d = x - pointerX;
          lift -= Math.exp(-(d * d) / 28800) * energy * amp * 2.2;
        }

        const top = base + lift;
        const span = height - top;
        if (span <= 0) continue;

        let row = 0;
        for (let y = top; y < height + ROW; y += ROW, row++) {
          const depth = (y - top) / (span + 1);
          const alpha =
            (0.62 - depth * 0.56) * Math.min(1, span / height + 0.4) * boost;
          if (alpha <= 0.015) break;

          ctx.globalAlpha = Math.min(0.92, alpha);
          ctx.fillStyle = row < 2 ? ink : accent;
          const size = row === 0 ? 2.8 : row < 3 ? 2.2 : 1.7;
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }

      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      energy = active ? energy * 0.965 : energy * 0.985;
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (motion.matches) {
        draw(0);
        return;
      }
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readColors();
      if (motion.matches) draw(0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      active = pointerX >= 0 && pointerX <= rect.width;
      if (!active) return;
      energy = Math.min(1.1, energy + 0.16);
    };

    const onPointerLeave = () => {
      active = false;
    };

    const onPointerDown = () => {
      energy = 1.1;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    start();

    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);
    hero.addEventListener("pointerdown", onPointerDown);
    motion.addEventListener("change", start);

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (motion.matches) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeObserver.disconnect();
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      hero.removeEventListener("pointerdown", onPointerDown);
      motion.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="hero-water" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

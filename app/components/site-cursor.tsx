"use client";

import { useEffect, useRef } from "react";

export function SiteCursor() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const halo = root.querySelector<HTMLElement>(".gc-halo");
    const dot = root.querySelector<HTMLElement>(".gc-dot");
    const ring = root.querySelector<HTMLElement>(".gc-ring");
    if (!halo || !dot || !ring) return;

    let x = 0;
    let y = 0;
    let ringX = 0;
    let ringY = 0;
    let frame = 0;
    let active = false;

    const place = (el: HTMLElement, px: number, py: number) => {
      el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
    };

    const follow = () => {
      ringX += (x - ringX) * 0.24;
      ringY += (y - ringY) * 0.24;
      if (Math.abs(x - ringX) < 0.15 && Math.abs(y - ringY) < 0.15) {
        ringX = x;
        ringY = y;
        frame = 0;
      } else {
        frame = requestAnimationFrame(follow);
      }
      place(ring, ringX, ringY);
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      place(dot, x, y);
      place(halo, x, y);
      if (!active) {
        active = true;
        ringX = x;
        ringY = y;
        place(ring, ringX, ringY);
        root.dataset.active = "true";
      }
      if (!frame) frame = requestAnimationFrame(follow);
      const target = event.target as Element | null;
      root.dataset.link = target?.closest("a, button, summary, label, [role='button']")
        ? "true"
        : "false";
    };

    const hide = () => {
      if (!active) return;
      active = false;
      root.dataset.active = "false";
      root.dataset.link = "false";
      root.dataset.press = "false";
    };

    const onDown = () => {
      root.dataset.press = "true";
    };

    const onUp = () => {
      root.dataset.press = "false";
    };

    const onVisibility = () => {
      if (document.hidden) hide();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("blur", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="site-cursor" ref={rootRef} data-active="false" aria-hidden="true">
      <span className="gc gc-halo">
        <i />
      </span>
      <span className="gc gc-dot">
        <i />
      </span>
      <span className="gc gc-ring">
        <i />
      </span>
    </div>
  );
}

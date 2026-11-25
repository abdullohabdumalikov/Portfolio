"use client";

import { useEffect, useRef, type RefObject } from "react";

export function FooterCursor({ scopeRef }: { scopeRef: RefObject<HTMLElement | null> }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    const root = rootRef.current;
    if (!scope || !root) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const halo = root.querySelector<HTMLElement>(".fc-halo");
    const dot = root.querySelector<HTMLElement>(".fc-dot");
    const ring = root.querySelector<HTMLElement>(".fc-ring");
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
      root.dataset.link = target?.closest("a, button") ? "true" : "false";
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

    const onScroll = () => {
      if (!active) return;
      if (!document.elementFromPoint(x, y)?.closest(".site-footer")) hide();
    };

    scope.addEventListener("pointermove", onMove);
    scope.addEventListener("pointerleave", hide);
    scope.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", hide);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      scope.removeEventListener("pointermove", onMove);
      scope.removeEventListener("pointerleave", hide);
      scope.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", hide);
    };
  }, [scopeRef]);

  return (
    <div className="footer-cursor" ref={rootRef} data-active="false" aria-hidden="true">
      <span className="fc fc-halo">
        <i />
      </span>
      <span className="fc fc-dot">
        <i />
      </span>
      <span className="fc fc-ring">
        <i />
      </span>
    </div>
  );
}

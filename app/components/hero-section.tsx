"use client";

import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ParticleField } from "./particle-field";
import { PixelWater } from "./pixel-water";
import { useSite } from "../lib/site-settings";
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion";

export function HeroSection() {
  const { t } = useSite();
  const heroRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    progressRef.current = value;
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.9, 0.35]);

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero-top wrap" />

      <motion.div
        className="wrap hero-stage"
        style={
          reduced
            ? undefined
            : {
              rotateX,
              scale,
              y,
              opacity,
              transformPerspective: 1200,
              transformOrigin: "50% 42%",
            }
        }
      >
        <p className="hero-eyebrow">
          {t.hero.eyebrow}
        </p>

        <h1 className="hero-name">
          <span className="hero-line">
            <span>Abdulloh</span>
          </span>
          <span className="hero-line hero-line-hot">
            <span>Abdumalikov</span>
          </span>
        </h1>

        <p className="hero-lead">
          {t.hero.lead}
        </p>

        <div className="hero-actions">
          <a className="btn" href="#work">
            {t.hero.primary}
            <ArrowDown size={16} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a
            className="btn btn-ghost"
            href="https://github.com/abdullohabdumalikov"
            target="_blank"
            rel="noreferrer"
          >
            {t.hero.secondary}
            <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      <ParticleField progressRef={progressRef} />

      <PixelWater />
    </section>
  );
}

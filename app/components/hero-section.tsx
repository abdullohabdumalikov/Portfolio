"use client";

import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ParticleField } from "./particle-field";
import { PixelWater } from "./pixel-water";
import { useSite } from "../lib/site-settings";
import { usePrefersReducedMotion } from "../lib/use-prefers-reduced-motion";
import { EASE, heroItem, heroLine, heroName, heroStagger } from "../lib/motion";

export function HeroSection() {
  const panelRef = useRef<HTMLElement>(null);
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
      <motion.div
        className="hero-top wrap"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >

      </motion.div>

      <motion.div
        className="wrap hero-stage"
        variants={heroStagger}
        initial="hidden"
        animate="show"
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
        <motion.p className="hero-eyebrow" variants={heroItem}>
          {t.hero.eyebrow}
        </motion.p>

        <motion.h1 className="hero-name" variants={heroName}>
          <span className="hero-line">
            <motion.span variants={heroLine}>Abdulloh</motion.span>
          </span>
          <span className="hero-line hero-line-hot">
            <motion.span variants={heroLine}>Abdumalikov</motion.span>
          </span>
        </motion.h1>

        <motion.p className="hero-lead" variants={heroItem}>
          {t.hero.lead}
        </motion.p>

        <motion.div className="hero-actions" variants={heroItem}>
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
        </motion.div>
      </motion.div>

      <ParticleField progressRef={progressRef} />

      <PixelWater />
    </section>
  );
}

"use client";

import { Code2, Grid2X2 } from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { spring, ease, stagger } from "../lib/animaster";
import { MagneticButton } from "./magnetic-button";
import { TextReveal } from "./text-reveal";
import { useSite } from "../lib/site-settings";

export function HeroSection() {
  const panelRef = useRef<HTMLElement>(null);
  const { t } = useSite();
  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const smoothBgY = useSpring(bgY, spring.gentle);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);

  return (
    <section className="hero-panel" id="home" ref={panelRef}>
      {/* Animated grid background */}
      <motion.div
        className="hero-grid-bg"
        style={{ y: smoothBgY }}
        aria-hidden="true"
      />

      {/* Floating gradient blobs */}
      <div className="hero-ambient hero-ambient-violet" aria-hidden="true" />
      <div className="hero-ambient hero-ambient-cyan" aria-hidden="true" />

      <motion.div
        className="hero-content"
        style={{ opacity: contentOpacity, scale: contentScale }}
      >
        {/* Staggered entrance */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: stagger(6, 0.1) },
          }}
        >
          <motion.p
            className="hero-kicker"
            variants={{
              hidden: { opacity: 0, x: -30, filter: "blur(4px)" },
              visible: {
                opacity: 1,
                x: 0,
                filter: "blur(0px)",
                transition: { duration: 0.6, ease: ease.smooth },
              },
            }}
          >
            {t.hero.kicker}
          </motion.p>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.7, ease: ease.smooth },
              },
            }}
          >
            <TextReveal text={t.hero.name} as="span" delay={0.3} />
          </motion.h1>

          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 40, scale: 0.95, filter: "blur(8px)" },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                transition: { duration: 0.8, ease: ease.smooth },
              },
            }}
          >
            {t.hero.role}
          </motion.h2>

          <motion.div
            className="hero-actions"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: ease.smooth },
              },
            }}
          >
            <MagneticButton className="outline-button" href="#projects" strength={0.2}>
              <Grid2X2 size={18} />
              {t.hero.projectButton}
            </MagneticButton>
            <MagneticButton
              className="outline-button muted-button"
              href="https://github.com/abdullohabdumalikov"
              strength={0.2}
            >
              <Code2 size={18} />
              {t.hero.githubButton}
            </MagneticButton>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

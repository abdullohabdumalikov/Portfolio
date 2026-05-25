"use client";

import { Code2, Grid2X2 } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="hero-panel" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.12, duration: 0.5 }}
        >
          Hi I am
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.22, duration: 0.5 }}
        >
          Abdulloh Abdumalikov
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.64 }}
        >
          Fullstack &amp; AI Specialist
        </motion.h2>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.54 }}
        >
          <a className="outline-button" href="#projects">
            <Grid2X2 size={18} />
            View Projects
          </a>
          <a
            className="outline-button muted-button"
            href="https://github.com/abdullohabdumalikov"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={18} />
            Github
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

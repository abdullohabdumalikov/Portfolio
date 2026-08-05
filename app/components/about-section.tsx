"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./reveal";
import { TextReveal } from "./text-reveal";
import { spring } from "../lib/animaster";
import { useSite } from "../lib/site-settings";

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useSite();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const starsY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const smoothStarsY = useSpring(starsY, spring.gentle);

  return (
    <section className="about-section section-frame" id="about" ref={ref}>
      <motion.div className="stars" aria-hidden="true" style={{ y: smoothStarsY }} />
      <Reveal>
        <h2 className="center-title">
          <TextReveal text={t.about.title} as="span" />
        </h2>
      </Reveal>
      <Reveal className="about-copy" delay={0.1}>
        {t.about.paragraphs.map((paragraph) => (
          <motion.p
            key={paragraph}
            whileHover={{ x: 4, color: "#e2f5f7" }}
            transition={{ duration: 0.3 }}
          >
            {paragraph}
          </motion.p>
        ))}
        <p className="contact-lines">
          {t.about.emailLabel}: <a href="mailto:a376666680@gmail.com">a376666680@gmail.com</a>
          <br />
          {t.about.phoneLabel}: <a href="tel:+998999559737">+998 99 955 97 37</a>
        </p>
      </Reveal>
    </section>
  );
}

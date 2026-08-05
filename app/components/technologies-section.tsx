"use client";

import { Code2, Image as ImageIcon, MessageSquareText, Sparkles, Video, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, type CSSProperties } from "react";
import { Reveal } from "./reveal";
import { TextReveal } from "./text-reveal";
import { spring as springConfig, ease } from "../lib/animaster";
import { useSite } from "../lib/site-settings";

const technologies = [
  { name: "React", url: "https://react.dev" },
  { name: "Lua", url: "https://www.lua.org" },
  { name: "Next.js", url: "https://nextjs.org" },
  { name: "TypeScript", url: "https://www.typescriptlang.org" },
  { name: "Tailwind", url: "https://tailwindcss.com" },
  { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "HTML", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { name: "CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
];

export function TechnologiesSection() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useSite();
  const aiToolGroups: Array<{
    id: "text" | "code" | "image" | "video";
    title: string;
    description: string;
    Icon: LucideIcon;
    tools: string[];
    panelTitle: string;
  }> = [
      { id: "text", title: t.technologies.groups[0].title, description: t.technologies.groups[0].description, Icon: MessageSquareText, tools: t.technologies.groups[0].tools, panelTitle: t.technologies.groups[0].panelTitle },
      { id: "code", title: t.technologies.groups[1].title, description: t.technologies.groups[1].description, Icon: Code2, tools: t.technologies.groups[1].tools, panelTitle: t.technologies.groups[1].panelTitle },
      { id: "image", title: t.technologies.groups[2].title, description: t.technologies.groups[2].description, Icon: ImageIcon, tools: t.technologies.groups[2].tools, panelTitle: t.technologies.groups[2].panelTitle },
      { id: "video", title: t.technologies.groups[3].title, description: t.technologies.groups[3].description, Icon: Video, tools: t.technologies.groups[3].tools, panelTitle: t.technologies.groups[3].panelTitle },
    ];
  const [selectedAi, setSelectedAi] = useState<(typeof aiToolGroups)[number]["id"] | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const smoothY = useSpring(parallaxY, springConfig.gentle);
  const selectedAiGroup = aiToolGroups.find((group) => group.id === selectedAi);

  return (
    <section className="technologies-section section-frame" id="technologies" ref={ref}>
      <motion.div className="stars" aria-hidden="true" style={{ y: smoothY }} />

      <Reveal className="tech-copy">
        <h2>
          <TextReveal text="02 //" as="span" delay={0} />
          <br />
          <TextReveal text={t.technologies.title.replace("02 // ", "")} as="span" delay={0.15} />
        </h2>
        <p>
          {t.technologies.description}
        </p>
        <div className="ai-tools" aria-label="AI tools capabilities">
          <p className="ai-tools-label">
            <Sparkles size={16} aria-hidden="true" /> {t.technologies.label}
          </p>
          <div className="ai-tools-grid">
            {aiToolGroups.map((group) => {
              const Icon = group.Icon;
              const isSelected = selectedAi === group.id;
              return (
                <motion.button
                  className={`ai-tool-card${isSelected ? " is-active" : ""}`}
                  type="button"
                  key={group.id}
                  aria-expanded={isSelected}
                  aria-controls="ai-tools-list"
                  onClick={() => setSelectedAi(isSelected ? null : group.id)}
                  whileHover={{ y: -4, scale: 1.01, rotate: -0.5 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                >
                  <Icon size={20} aria-hidden="true" />
                  <span>
                    <strong>{group.title}</strong>
                    <small>{group.description}</small>
                  </span>
                </motion.button>
              );
            })}
          </div>
          <AnimatePresence initial={false}>
            {selectedAiGroup && (
              <motion.div
                className="ai-tools-panel"
                id="ai-tools-list"
                initial={{ opacity: 0, y: -28, rotateX: 18, scale: 0.96, height: 0 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1, height: "auto" }}
                exit={{ opacity: 0, y: -16, rotateX: 12, scale: 0.98, height: 0 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <p><selectedAiGroup.Icon size={16} aria-hidden="true" /> {selectedAiGroup.panelTitle}</p>
                <div className="ai-tool-list">
                  {selectedAiGroup.tools.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>

      {/* Desktop Orbit */}
      <Reveal className="orbit-wrap" delay={0.12}>
        <div className="orbit-stage">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-inner" />
          <a
            className="core-chip"
            href="https://developer.mozilla.org"
            target="_blank"
            rel="noreferrer"
            aria-label="Open developer documentation"
          >
            <Code2 size={30} />
          </a>
          <div className="tech-orbit" aria-label="Technology links">
            {technologies.map((tech, index) => (
              <a
                className="tech-chip"
                href={tech.url}
                key={tech.name}
                target="_blank"
                rel="noreferrer"
                style={
                  {
                    "--index": index,
                    "--count": technologies.length,
                  } as CSSProperties
                }
              >
                <span>{tech.name}</span>
              </a>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Mobile Grid */}
      <Reveal className="tech-grid-mobile" delay={0.12}>
        {technologies.map((tech, index) => (
          <motion.a
            className={`tech-card-mobile tech-card-${tech.name.toLowerCase().replace(".", "")}`}
            href={tech.url}
            key={tech.name}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.5, ease: ease.smooth }}
            whileHover={{ y: -6, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="tech-card-logo">
              <Code2 size={16} />
            </span>
            <span className="tech-card-name">{tech.name}</span>
          </motion.a>
        ))}
      </Reveal>
    </section>
  );
}

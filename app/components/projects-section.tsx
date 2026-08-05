"use client";

import { ArrowLeft, ArrowRight, Grid2X2, Rocket, Wrench } from "lucide-react";
import EmblaCarousel, { type EmblaCarouselType } from "embla-carousel";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "./reveal";
import { TextReveal } from "./text-reveal";
import { spring as springConfig, ease } from "../lib/animaster";
import { useSite } from "../lib/site-settings";

const projects = [
  {
    title: "Hangmanoid",
    text: "Hangmanoid is an interactive, fast-paced word-guessing game featuring modern mechanics and engaging gameplay",
    icon: ArrowRight,
    href: "https://github.com/abdullohabdumalikov/hangmanoid-game.git",
    tone: "cyan",
  },
  {
    title: "Adminly",
    text: "Adminly is a clean and modern admin dashboard UI designed for efficient system management and internal workflows.",
    icon: Grid2X2,
    href: "https://github.com/akmaljonmordayev/Adminly.git",
    tone: "violet",
  },
  {
    title: "Tasbeh.com",
    text: "Tasbeh.com is a focused digital counter project with a clean interface, quick interactions, and simple daily-use flow.",
    icon: Wrench,
    href: "https://github.com/abdullohabdumalikov/tasbeh.com.git",
    tone: "cyan",
  },
  {
    title: "MYNEXTAPP",
    text: "MYNEXTAPP is a full-stack web application designed for high performance, seamless user experience, and scalable architecture",
    icon: Rocket,
    href: "https://github.com/abdullohabdumalikov/mynextapp.git",
    tone: "violet",
  },
];

export function ProjectsSection() {
  const emblaRef = useRef<HTMLDivElement>(null);
  const { t } = useSite();
  const emblaApi = useRef<EmblaCarouselType | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const smoothBgY = useSpring(bgY, springConfig.gentle);

  const updateButtons = useCallback(() => {
    const api = emblaApi.current;
    if (!api) return;
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    const node = emblaRef.current;
    if (!node) return;

    const media = window.matchMedia("(max-width: 767px)");

    const setup = () => {
      if (media.matches && !emblaApi.current) {
        emblaApi.current = EmblaCarousel(node, {
          align: "start",
          containScroll: "trimSnaps",
        });
        emblaApi.current.on("select", updateButtons);
        emblaApi.current.on("reInit", updateButtons);
        updateButtons();
      }

      if (!media.matches && emblaApi.current) {
        emblaApi.current.destroy();
        emblaApi.current = null;
        setCanScrollPrev(false);
        setCanScrollNext(false);
      }
    };

    setup();
    media.addEventListener("change", setup);

    return () => {
      media.removeEventListener("change", setup);
      emblaApi.current?.destroy();
      emblaApi.current = null;
    };
  }, [updateButtons]);

  const scrollPrev = () => emblaApi.current?.scrollPrev();
  const scrollNext = () => emblaApi.current?.scrollNext();

  return (
    <section className="projects-section section-frame" id="projects" ref={sectionRef}>
      <motion.div className="stars" aria-hidden="true" style={{ y: smoothBgY }} />

      <Reveal>
        <h2 className="center-title">
          <TextReveal text={t.projects.title} as="span" />
        </h2>
        <p className="projects-subtitle">{t.projects.subtitle}</p>
      </Reveal>

      <div className="project-carousel" ref={emblaRef}>
        <div className="project-layout">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Tilt
                className="project-tilt"
                key={project.title}
                tiltMaxAngleX={6}
                tiltMaxAngleY={6}
                glareEnable
                glareMaxOpacity={0.18}
                glareBorderRadius="16px"
                scale={1.02}
                perspective={1000}
              >
                <motion.article
                  className={`figma-card project-${index + 1}`}
                  initial={{ opacity: 0, y: 80, scale: 0.9, rotateX: 8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.7,
                    ease: ease.smooth,
                  }}
                  whileHover={{ y: -10 }}
                  onPointerMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    e.currentTarget.style.setProperty("--mouse-x", `${x}%`);
                    e.currentTarget.style.setProperty("--mouse-y", `${y}%`);
                  }}
                >
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.text}</p>
                  </div>
                  <motion.a
                    className={`project-icon ${project.tone}`}
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title}`}
                    whileHover={{ rotate: 15, scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    transition={springConfig.bouncy}
                  >
                    <Icon size={25} />
                  </motion.a>
                </motion.article>
              </Tilt>
            );
          })}
        </div>
      </div>

      <div className="project-carousel-actions" aria-label="Project carousel controls">
        <motion.button
          type="button"
          onClick={scrollPrev}
          disabled={!canScrollPrev}
          aria-label={t.projects.prevLabel}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft size={20} />
        </motion.button>
        <motion.button
          type="button"
          onClick={scrollNext}
          disabled={!canScrollNext}
          aria-label={t.projects.nextLabel}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowRight size={20} />
        </motion.button>
      </div>
    </section>
  );
}

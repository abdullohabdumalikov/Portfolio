"use client";

import { ArrowRight, Grid2X2, Rocket, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "./reveal";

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
  return (
    <section className="projects-section section-frame" id="projects">
      <div className="stars" aria-hidden="true" />
      <Reveal>
        <h2 className="center-title">03 // PROJECTS</h2>
        <p className="projects-subtitle">GitHub addresses of my projects</p>
      </Reveal>
      <div className="project-layout">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <motion.article
              className={`figma-card project-${index + 1}`}
              key={project.title}
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                delay: index * 0.08,
                duration: 0.62,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8 }}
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
                whileHover={{ rotate: 12, scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
              >
                <Icon size={25} />
              </motion.a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

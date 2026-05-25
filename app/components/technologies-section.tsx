"use client";

import { Code2 } from "lucide-react";
import type { CSSProperties } from "react";
import { Reveal } from "./reveal";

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
  return (
    <section className="technologies-section section-frame" id="technologies">
      <div className="stars" aria-hidden="true" />
      <Reveal className="tech-copy">
        <h2>
          02 //
          <br />
          TECHNOLOGIES
        </h2>
        <p>
          I use modern and efficient technologies to build high-quality web
          applications. My technology stack is carefully selected to ensure
          clean code, strong performance, and scalability.
        </p>
      </Reveal>

      {/* Desktop Orbit Wrap (visible on desktop) */}
      <Reveal className="orbit-wrap" delay={0.12}>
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
      </Reveal>

      {/* Mobile Glassmorphic Tech Grid (visible on mobile/tablet) */}
      <Reveal className="tech-grid-mobile" delay={0.12}>
        {technologies.map((tech) => (
          <a
            className={`tech-card-mobile tech-card-${tech.name.toLowerCase().replace(".", "")}`}
            href={tech.url}
            key={tech.name}
            target="_blank"
            rel="noreferrer"
          >
            <span className="tech-card-logo">
              <Code2 size={16} />
            </span>
            <span className="tech-card-name">{tech.name}</span>
          </a>
        ))}
      </Reveal>
    </section>
  );
}


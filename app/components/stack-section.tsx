"use client";

import { ArrowUpRight } from "lucide-react";
import { useSite } from "../lib/site-settings";
import { AccentTitle } from "./section-head";

const stack = [
  { name: "React", href: "https://react.dev" },
  { name: "Next.js", href: "https://nextjs.org" },
  { name: "TypeScript", href: "https://www.typescriptlang.org" },
  { name: "JavaScript", href: "https://developer.mozilla.org/docs/Web/JavaScript" },
  { name: "Tailwind CSS", href: "https://tailwindcss.com" },
  { name: "HTML & CSS", href: "https://developer.mozilla.org/docs/Web" },
  { name: "Node.js", href: "https://nodejs.org" },
  { name: "Python", href: "https://www.python.org" },
];

const pad = (value: number) => String(value).padStart(2, "0");

export function StackSection() {
  const { t } = useSite();

  return (
    <section className="sec sec-alt" id="stack">
      <div className="wrap">
        <header className="sec-head sec-head-wide">
          <p className="sec-label">
            <span className="sec-index">03</span>
            <span>{t.stack.label}</span>
          </p>
          <h2 className="sec-title">
            <AccentTitle text={t.stack.title} />
          </h2>
          <p className="sec-intro">{t.stack.intro}</p>
        </header>

        <div className="stack-board">
          <div className="stack-col">
            <div className="stack-col-head">
              <h3>{t.stack.stackTitle}</h3>
              <span className="stack-count">{pad(stack.length)}</span>
            </div>
            <article className="stack-panel">
              <ul className="tech-list">
                {stack.map((item, index) => (
                  <li key={item.name}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      <span className="tech-num">{pad(index + 1)}</span>
                      <span className="tech-name">{item.name}</span>
                      <ArrowUpRight
                        className="tech-arrow"
                        size={14}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="stack-col">
            <div className="stack-col-head">
              <h3>{t.stack.toolsTitle}</h3>
              <span className="stack-count">{pad(t.stack.groups.length)}</span>
            </div>
            <div className="tool-grid">
              {t.stack.groups.map((group, index) => (
                <article className="tool-card" key={index}>
                  <div className="tool-card-head">
                    <span className="tool-num">{pad(index + 1)}</span>
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="tool-chips">
                    {group.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="stack-marquee" aria-hidden="true">
          <div className="stack-marquee-track">
            {[0, 1].map((copy) => (
              <span key={copy}>
                {stack.map((item) => (
                  <span className="stack-marquee-item" key={`${copy}-${item.name}`}>
                    {item.name}
                    <i>·</i>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

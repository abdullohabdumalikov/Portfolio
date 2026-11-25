"use client";

import { SectionHead } from "./section-head";
import { useSite } from "../lib/site-settings";

export function AboutSection() {
  const { t } = useSite();
  const [lead, ...rest] = t.about.paragraphs;

  return (
    <section className="sec" id="about">
      <div className="wrap">
        <SectionHead index="01" label={t.about.label} title={t.about.title} intro={lead} />

        <dl className="stat-row">
          {t.about.facts.map((fact, index) => (
            <div className="stat" key={index}>
              <dd>{fact.value}</dd>
              <dt>{fact.label}</dt>
            </div>
          ))}
        </dl>

        <div className="about-prose">
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight } from "lucide-react";
import { ScrollCard } from "./scroll-card";
import { SectionHead } from "./section-head";
import { useSite } from "../lib/site-settings";

const repos: Record<string, string> = {
  Hangmanoid: "https://github.com/abdullohabdumalikov/hangmanoid-game.git",
  Adminly: "https://github.com/akmaljonmordayev/Adminly.git",
  "Tasbeh.com": "https://github.com/abdullohabdumalikov/tasbeh.com.git",
  MYNEXTAPP: "https://github.com/abdullohabdumalikov/mynextapp.git",
};

const motifs: Record<string, "letters" | "table" | "counter" | "layers"> = {
  Hangmanoid: "letters",
  Adminly: "table",
  "Tasbeh.com": "counter",
  MYNEXTAPP: "layers",
};

function CoverMotif({ id }: { id: "letters" | "table" | "counter" | "layers" }) {
  if (id === "letters") {
    return (
      <span className="cover-letters" aria-hidden="true">
        {["H", "A", "N", "G", "M", "A", "N", ""].map((letter, index) => (
          <span
            className={`cover-tile${index === 7 ? " is-blank" : ""}${
              index === 4 ? " is-hot" : ""
            }`}
            key={index}
          >
            {letter}
          </span>
        ))}
      </span>
    );
  }

  if (id === "table") {
    return (
      <span className="cover-table" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((row) => (
          <span className="cover-tr" key={row}>
            <span className="cover-cell" />
            <span className="cover-cell" />
            <span className={`cover-cell cover-cell-end${row === 1 ? " is-hot" : ""}`} />
          </span>
        ))}
      </span>
    );
  }

  if (id === "counter") {
    return (
      <span className="cover-counter" aria-hidden="true">
        <span className="cover-ring" />
        <span className="cover-ring" />
        <span className="cover-count">33</span>
      </span>
    );
  }

  return (
    <span className="cover-layers" aria-hidden="true">
      <span className="cover-layer" />
      <span className="cover-layer" />
      <span className="cover-layer">
        <span className="cover-chip">APP</span>
      </span>
    </span>
  );
}

export function WorkSection() {
  const { t } = useSite();

  return (
    <section className="sec" id="work">
      <div className="wrap">
        <SectionHead index="04" label={t.work.label} title={t.work.title} intro={t.work.intro} />

        <ol className="work-list">
          {t.work.items.map((item, index) => {
            const href = repos[item.title];
            const motif = motifs[item.title];
            if (!href || !motif) return null;

            return (
              <li key={item.title}>
                <ScrollCard className="work-card" href={href}>
                  <span className="work-cover">
                    <span className="work-cover-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <CoverMotif id={motif} />
                  </span>

                  <span className="work-body">
                    <span className="work-meta">{item.kind}</span>
                    <span className="work-title">{item.title}</span>
                    <span className="work-desc">{item.text}</span>
                    <span className="work-go">
                      {t.work.linkLabel}
                      <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </span>
                </ScrollCard>
              </li>
            );
          })}
        </ol>

        <a
          className="work-more"
          href="https://github.com/abdullohabdumalikov"
          target="_blank"
          rel="noreferrer"
        >
          {t.work.more}
          <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

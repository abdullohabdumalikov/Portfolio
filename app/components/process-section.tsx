"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { useSite } from "../lib/site-settings";
import { AccentTitle } from "./section-head";
import { ProcessPoster } from "./process-poster";
import { ProcessScene } from "./process-scene";

export function ProcessSection() {
  const { t } = useSite();
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [step, setStep] = useState(0);
  const [live, setLive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    progressRef.current = value;
    const next = value < 1 / 3 ? 0 : value < 2 / 3 ? 1 : 2;
    setStep((current) => (current === next ? current : next));
  });

  return (
    <section
      className="process"
      id="process"
      ref={sectionRef}
      aria-labelledby="process-title"
    >
      <div className="process-pin">
        <div className="wrap process-grid">
          <div className="process-copy">
            <p className="sec-label">
              <span className="sec-index">02</span>
              <span>{t.process.label}</span>
            </p>
            <h2 className="sec-title" id="process-title">
              <AccentTitle text={t.process.title} />
            </h2>
            <p className="sec-intro">{t.process.lead}</p>

            <ol className="steps">
              {t.process.steps.map((item, index) => (
                <li key={index} className={index === step ? "is-active" : undefined}>
                  <span className="step-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="process-stage">
            <ProcessPoster hidden={live} />
            <ProcessScene progressRef={progressRef} onReady={() => setLive(true)} />
          </div>
        </div>
      </div>
    </section>
  );
}

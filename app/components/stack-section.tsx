"use client";

import { useSite } from "../lib/site-settings";
import { AccentTitle } from "./section-head";

const stack = [
  { name: "React", href: "https://react.dev" },
  { name: "Next.js", href: "https://nextjs.org" },
  { name: "TypeScript", href: "https://www.typescriptlang.org" },
  { name: "JavaScript", href: "https://developer.mozilla.org/docs/Web/JavaScript" },
  { name: "Tailwind CSS", href: "https://tailwindcss.com" },
  { name: "HTML & CSS", href: "https://developer.mozilla.org/docs/Web" },
  { name: "Lua", href: "https://www.lua.org" },
  { name: "Python", href: "https://www.python.org" },
];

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

        <div className="stack-cols">
          <div>
            <h3 className="col-title">{t.stack.stackTitle}</h3>
            <ul className="stack-rows">
              {stack.map((item) => (
                <li key={item.name}>
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="col-title">{t.stack.toolsTitle}</h3>
            <dl className="tool-rows">
              {t.stack.groups.map((group, index) => (
                <div className="tool-row" key={index}>
                  <dt>{group.title}</dt>
                  <dd>{group.tools.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

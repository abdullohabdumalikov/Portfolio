"use client";

import { useRef } from "react";
import { ArrowUp } from "lucide-react";
import { FooterCursor } from "./footer-cursor";
import { ScrollWord } from "./scroll-word";
import { useSite } from "../lib/site-settings";

const sections = [
  { key: "about", href: "#about" },
  { key: "process", href: "#process" },
  { key: "stack", href: "#stack" },
  { key: "work", href: "#work" },
  { key: "contact", href: "#contact" },
] as const;

export function SiteFooter() {
  const { t } = useSite();
  const footerRef = useRef<HTMLElement>(null);

  return (
    <footer className="site-footer" ref={footerRef}>
      <FooterCursor scopeRef={footerRef} />
      <div className="wrap footer-grid">
        <div className="footer-lead">
          <p className="footer-kicker">{t.footer.kicker}</p>
          <a className="footer-mail" href="mailto:a376666680@gmail.com">
            a376666680@gmail.com
          </a>
          <p className="footer-note">{t.footer.note}</p>
        </div>

        <nav className="footer-col" aria-label={t.footer.sections}>
          <h2>{t.footer.sections}</h2>
          {sections.map((section) => (
            <a href={section.href} key={section.key}>
              {t.nav[section.key]}
            </a>
          ))}
        </nav>

        <nav className="footer-col" aria-label={t.contact.socialsTitle}>
          <h2>{t.contact.socialsTitle}</h2>
          {t.contact.socials.map((social) => (
            <a href={social.href} key={social.href} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          ))}
        </nav>
      </div>

      <ScrollWord />

      <div className="wrap footer-base">

        <p>© {new Date().getFullYear()} Abdulloh Abdumalikov</p>
        <a className="footer-top" href="#top">
          {t.footer.top}
          <ArrowUp size={14} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

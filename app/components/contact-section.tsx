"use client";

import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "../contact-form";
import { CodeWindow } from "./code-window";
import { SectionHead } from "./section-head";
import { useSite } from "../lib/site-settings";

export function ContactSection() {
  const { t } = useSite();

  return (
    <section className="sec sec-alt" id="contact">
      <div className="wrap">
        <SectionHead
          index="05"
          label={t.contact.label}
          title={t.contact.title}
          intro={t.contact.intro}
        />

        <div className="contact-grid">
          <div>
            <a className="contact-email" href="mailto:a376666680@gmail.com">
              a376666680@gmail.com
              <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </a>

            <p className="contact-sub">{t.contact.socialsTitle}</p>
            <ul className="social-list">
              {t.contact.socials.map((social) => (
                <li key={social.href}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    <span className="social-name">{social.label}</span>
                    <span className="social-handle">{social.handle}</span>
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="contact-code">
              <CodeWindow />
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

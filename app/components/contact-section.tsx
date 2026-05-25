"use client";

import { motion } from "framer-motion";
import { ContactForm } from "../contact-form";
import { Reveal } from "./reveal";

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12s0-3.35-.43-4.96a3.02 3.02 0 0 0-2.13-2.14C17.83 4.47 12 4.47 12 4.47s-5.83 0-7.44.43a3.02 3.02 0 0 0-2.13 2.14C2 8.65 2 12 2 12s0 3.35.43 4.96a3.02 3.02 0 0 0 2.13 2.14c1.61.43 7.44.43 7.44.43s5.83 0 7.44-.43a3.02 3.02 0 0 0 2.13-2.14C22 15.35 22 12 22 12ZM10 15.1V8.9l5.25 3.1L10 15.1Z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21.62 3.26 2.72 10.55c-1.29.52-1.28 1.24-.24 1.56l4.85 1.51 1.86 5.7c.23.64.12.9.78.9.51 0 .74-.23 1.03-.51l2.47-2.4 5.14 3.8c.95.52 1.63.25 1.87-.88l3.38-15.94c.35-1.38-.52-2-1.24-1.03ZM8.08 13.28l10.64-6.71c.53-.32 1.01-.15.62.2l-9.1 8.22-.35 3.75-1.81-5.46Z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.55.1.75-.24.75-.53v-2.05c-3.05.67-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.6-1.22-1.6-.99-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.67 2.57 1.19 3.2.91.1-.7.38-1.19.69-1.46-2.44-.28-5-1.22-5-5.42 0-1.2.43-2.17 1.13-2.94-.11-.28-.49-1.4.11-2.9 0 0 .92-.3 3.03 1.12a10.43 10.43 0 0 1 5.5 0c2.1-1.42 3.03-1.12 3.03-1.12.6 1.5.22 2.62.11 2.9.7.77 1.13 1.74 1.13 2.94 0 4.22-2.57 5.14-5.01 5.41.39.34.74 1.01.74 2.04V22c0 .29.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

export function ContactSection() {
  return (
    <section className="contact-section section-frame" id="contact">
      <div className="stars" aria-hidden="true" />
      <Reveal className="contact-heading">
        <h2>05 // CONTACT US</h2>
        <p>Experimental Integrated Workspace</p>
      </Reveal>
      <div className="contact-grid">
        <Reveal>
          <ContactForm />
        </Reveal>
        <motion.aside
          className="social-card"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3>MY SOCIALS</h3>
          <a
            href="https://youtube.com/@abdullohcoder"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon play">
              <YoutubeIcon />
            </span>
            <span>@abdullohcoder</span>
          </a>
          <a
            href="https://t.me/abdullohabdumalikov05"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon send">
              <TelegramIcon />
            </span>
            <span>@abdullohabdumalikov05</span>
          </a>
          <a
            href="https://github.com/abdullohabdumalikov"
            target="_blank"
            rel="noreferrer"
          >
            <span className="social-icon git">
              <GithubIcon />
            </span>
            <span>abdullohabdumalikov</span>
          </a>
        </motion.aside>
      </div>
    </section>
  );
}

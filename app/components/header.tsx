"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { useSite, type Language } from "../lib/site-settings";
import { EASE } from "../lib/motion";

const links = [
  { key: "about", href: "#about" },
  { key: "process", href: "#process" },
  { key: "stack", href: "#stack" },
  { key: "work", href: "#work" },
  { key: "contact", href: "#contact" },
] as const;

const menuStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
};

const menuItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

function ThemeToggle() {
  const { toggleTheme, t } = useSite();

  return (
    <button
      className="icon-btn"
      type="button"
      onClick={toggleTheme}
      aria-label={t.common.theme}
      title={t.common.theme}
    >
      <Moon className="ic-when-light" size={16} strokeWidth={1.5} aria-hidden="true" />
      <Sun className="ic-when-dark" size={16} strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}

const LANGS: Array<{ code: Language; label: string }> = [
  { code: "en", label: "English" },
  { code: "uz", label: "O‘zbekcha" },
  { code: "ru", label: "Русский" },
];

function LanguageSelect() {
  const { lang, setLang, t } = useSite();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const close = (refocus = false) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    optionRefs.current[LANGS.findIndex((item) => item.code === lang)]?.focus();
  }, [open, lang]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      close(true);
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = optionRefs.current.filter(Boolean) as HTMLButtonElement[];
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      event.key === "ArrowDown"
        ? (current + 1) % items.length
        : (current - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  const onBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  return (
    <div
      className="lang-menu"
      ref={rootRef}
      data-open={open}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
    >
      <button
        ref={triggerRef}
        className="lang-btn"
        type="button"
        aria-label={`${t.common.lang}: ${lang.toUpperCase()}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? "lang-options" : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe size={13} strokeWidth={1.6} aria-hidden="true" />
        <span className="lang-code">{lang.toUpperCase()}</span>
        <ChevronDown className="lang-chev" size={12} strokeWidth={1.8} aria-hidden="true" />
      </button>

      {open ? (
        <div className="lang-pop" id="lang-options" role="listbox" aria-label={t.common.lang}>
          {LANGS.map((item, index) => (
            <button
              key={item.code}
              ref={(node) => {
                optionRefs.current[index] = node;
              }}
              className="lang-opt"
              type="button"
              role="option"
              tabIndex={-1}
              aria-selected={item.code === lang}
              onClick={() => {
                setLang(item.code);
                close(true);
              }}
            >
              <span className="lang-opt-code">{item.code.toUpperCase()}</span>
              <span className="lang-opt-label">{item.label}</span>
              {item.code === lang ? (
                <Check className="lang-check" size={13} strokeWidth={2} aria-hidden="true" />
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useSite();

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1081px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  const close = () => setIsOpen(false);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t.common.skip}
      </a>

      <header className="dock">
        <div className="dock-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-name">
              Abdulloh<span className="brand-last"> Abdumalikov</span>
            </span>
          </a>

          <nav className="dock-nav" aria-label="Primary">
            {links.map((link) => (
              <a href={link.href} key={link.href}>
                {t.nav[link.key]}
              </a>
            ))}
          </nav>

          <div className="dock-tools">
            <ThemeToggle />
            <LanguageSelect />
            <a className="btn btn-sm dock-hire" href="#contact">
              {t.header.hire}
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              className="icon-btn menu-btn"
              type="button"
              onClick={() => setIsOpen(true)}
              aria-expanded={isOpen}
              aria-controls="site-menu"
              aria-label={t.header.menu}
            >
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="menu"
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.header.menu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <motion.div
              className="wrap menu-inner"
              variants={menuStagger}
              initial="hidden"
              animate="show"
            >
              <div className="menu-top">
                <a className="brand" href="#top" onClick={close}>
                  <span className="brand-mark" aria-hidden="true" />
                  <span className="brand-name">
                    Abdulloh<span className="brand-last"> Abdumalikov</span>
                  </span>
                </a>
                <button
                  className="icon-btn"
                  type="button"
                  onClick={close}
                  aria-label={t.header.close}
                  autoFocus
                >
                  <X size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <nav className="menu-nav" aria-label="Primary">
                {links.map((link) => (
                  <motion.a href={link.href} key={link.href} onClick={close} variants={menuItem}>
                    {t.nav[link.key]}
                  </motion.a>
                ))}
              </nav>

              <div className="menu-foot">
                <a className="btn btn-block" href="#contact" onClick={close}>
                  {t.header.hire}
                  <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <div className="dock-tools">
                  <ThemeToggle />
                  <LanguageSelect />
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

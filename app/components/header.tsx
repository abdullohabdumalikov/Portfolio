"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { spring, ease } from "../lib/animaster";
import { useSite, type Language } from "../lib/site-settings";

const links = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "technologies", href: "#technologies" },
  { key: "projects", href: "#projects" },
  { key: "contact", href: "#contact" },
] as const;

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme, lang, setLang, t } = useSite();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const drawerVariants: Variants = {
    closed: {
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const linkVariants: Variants = {
    closed: { opacity: 0, x: 50, filter: "blur(4px)" },
    open: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: ease.smooth } },
  };

  return (
    <>
      <motion.header
        className="site-header"
        initial={{ opacity: 0, marginTop: -20 }}
        animate={{ opacity: 1, marginTop: 0 }}
        transition={{ duration: 0.7, ease: ease.smooth }}
        style={{
          borderColor: scrolled ? "rgba(114, 219, 232, 0.2)" : undefined,
          boxShadow: scrolled
            ? "0 8px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(114, 219, 232, 0.1)"
            : undefined,
        }}
      >
        <motion.a
          className="header-logo"
          href="#home"
          whileHover={{ scale: 1.1, rotate: -8 }}
          whileTap={{ scale: 0.95 }}
          transition={spring.bouncy}
        >
          AA
        </motion.a>
        <nav aria-label="Primary navigation" className="desktop-nav">
          {links.map((link) => (
            <motion.a
              href={link.href}
              key={link.href}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={spring.snappy}
            >
              {t.nav[link.key]}
            </motion.a>
          ))}
        </nav>
        <div className="site-controls">
          <button className="setting-pill" type="button" onClick={toggleTheme} aria-label={`${t.common.theme} toggle`}>
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <select
            className="lang-select"
            aria-label={t.common.lang}
            value={lang}
            onChange={(event) => setLang(event.target.value as Language)}
          >
            <option value="en">EN</option>
            <option value="uz">UZ</option>
            <option value="ru">RU</option>
          </select>
        </div>
        <motion.a
          className="header-action"
          href="#contact"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={spring.snappy}
        >
          {t.header.hire}
        </motion.a>

        <motion.a
          className="mobile-logo"
          href="#home"
          onClick={() => setIsOpen(false)}
          whileHover={{ scale: 1.1, rotate: -8 }}
          whileTap={{ scale: 0.95 }}
        >
          AA
        </motion.a>

        <motion.button
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label={t.header.menuLabel}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.span
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={24} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={24} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="drawer-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
            />
            <motion.div
              className="mobile-drawer"
              initial="closed"
              animate="open"
              exit="closed"
              variants={drawerVariants}
            >
              <div className="drawer-header-pad" />
              <nav className="drawer-nav">
                {links.map((link, index) => (
                  <motion.a
                    href={link.href}
                    key={link.href}
                    variants={linkVariants}
                    onClick={toggleMenu}
                    whileHover={{ scale: 1.05, x: 12, color: "#72dbe8" }}
                    whileTap={{ scale: 0.97 }}
                    transition={spring.snappy}
                  >
                    <motion.span
                      style={{
                        display: "inline-block",
                        width: "24px",
                        color: "var(--dim)",
                        fontSize: "12px",
                        marginRight: "12px",
                        fontFamily: "'Consolas', monospace",
                      }}
                    >
                      0{index + 1}
                    </motion.span>
                    <span>{t.nav[link.key]}</span>
                  </motion.a>
                ))}
              </nav>
              <motion.div className="drawer-footer" variants={linkVariants}>
                <div className="drawer-controls">
                  <button className="setting-pill" type="button" onClick={toggleTheme} aria-label={`${t.common.theme} toggle`}>
                    {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                  </button>
                  <select
                    className="lang-select"
                    aria-label={t.common.lang}
                    value={lang}
                    onChange={(event) => setLang(event.target.value as Language)}
                  >
                    <option value="en">EN</option>
                    <option value="uz">UZ</option>
                    <option value="ru">RU</option>
                  </select>
                </div>
                <motion.a
                  className="outline-button mobile-drawer-cta"
                  href="#contact"
                  onClick={toggleMenu}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {t.header.hire}
                </motion.a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

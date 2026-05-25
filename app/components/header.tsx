"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Technologies", href: "#technologies" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // Close mobile menu on resize if screen becomes desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Framer Motion variants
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
    closed: { opacity: 0, x: 50 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <>
      <motion.header
        className="site-header"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <a className="header-logo" href="#home">
          AA
        </a>
        <nav aria-label="Primary navigation" className="desktop-nav">
          {links.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="header-action" href="#contact">
          Hire me
        </a>

        {/* Mobile Logo & Burger Icon (Only visible on mobile/tablet) */}
        <a className="mobile-logo" href="#home" onClick={() => setIsOpen(false)}>
          AA
        </a>

        <button
          className="mobile-toggle"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.header>

      {/* Mobile Glassmorphic Drawer overlay */}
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
                {links.map((link) => (
                  <motion.a
                    href={link.href}
                    key={link.href}
                    variants={linkVariants}
                    onClick={toggleMenu}
                    whileHover={{ scale: 1.05, x: 8 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{link.label}</span>
                  </motion.a>
                ))}
              </nav>
              <motion.div className="drawer-footer" variants={linkVariants}>
                <a
                  className="outline-button mobile-drawer-cta"
                  href="#contact"
                  onClick={toggleMenu}
                >
                  Hire me
                </a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}


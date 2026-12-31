"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import RotatingLogo from "./RotatingLogo";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ href, children, onClick }) => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    whileHover={{ y: -2 }}
    className="font-mono text-sm"
  >
    <Link href={href} className="text-[var(--muted)] hover:text-[var(--accent)] mt-2 transition-colors" onClick={onClick}>
      {children}
    </Link>
  </motion.div>
);

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const useLightTheme = savedTheme ? savedTheme === "light" : prefersLight;
    setIsLight(useLightTheme);
    document.documentElement.dataset.theme = useLightTheme ? "light" : "dark";
    window.dispatchEvent(new Event("portfolio-theme-change"));
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const toggleTheme = () => {
    const nextIsLight = !isLight;
    setIsLight(nextIsLight);
    document.documentElement.dataset.theme = nextIsLight ? "light" : "dark";
    window.localStorage.setItem("portfolio-theme", nextIsLight ? "light" : "dark");
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };

  return (
    <nav aria-label="Primary navigation" className="site-header fixed top-0 w-full z-50 font-mono">
      <div
        className="container mx-auto max-w-7xl px-6 md:px-10 py-3 flex justify-between items-center"
        style={{
          fontFamily: "'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace",
        }}
      >
        {/* Logo */}
        <div className="flex-shrink-0 scale-75 origin-left">
          <Link href="/" aria-label="Owolabi Emmanuel home">
            <RotatingLogo />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          <div className="md:flex items-center gap-6">
            <NavLink href="#about">
              <span className="text-[var(--accent)]">01</span> About
            </NavLink>
            <NavLink href="#experience">
              <span className="text-[var(--accent)]">02</span> Experience
            </NavLink>
            <NavLink href="#work">
              <span className="text-[var(--accent)]">03</span> Work
            </NavLink>
            <NavLink href="#education-skills">
              <span className="text-[var(--accent)]">04</span> Skills
            </NavLink>
            <NavLink href="#contact">
              <span className="text-[var(--accent)]">05</span> Contact
            </NavLink>
          </div>

          <motion.button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${isLight ? "night" : "day"} theme`} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            {isLight ? <Moon size={14} /> : <Sun size={14} />}
            {isLight ? "Night" : "Day"}
          </motion.button>

          <motion.a
            href="#work"
            target="_blank"
            rel="noopener noreferrer"
            className="outline-cta px-4 py-2 text-sm"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Resume
          </motion.a>
        </div>

        {/* Mobile Menu Toggle */}
        <motion.button
          ref={menuButtonRef}
          type="button"
          className="md:hidden text-[var(--foreground)]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          whileTap={{ rotate: 90, scale: 0.9 }}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ type: "tween", duration: 0.4 }}
            className="site-header md:hidden flex flex-col items-center gap-5 py-6 font-mono"
          >
            <NavLink href="#about" onClick={() => setIsOpen(false)}>
              <span className="text-[var(--accent)]">01</span> About
            </NavLink>
            <NavLink href="#experience" onClick={() => setIsOpen(false)}>
              <span className="text-[var(--accent)]">02</span> Experience
            </NavLink>
            <NavLink href="#work" onClick={() => setIsOpen(false)}>
              <span className="text-[var(--accent)]">03</span> Work
            </NavLink>
            <NavLink href="#education-skills" onClick={() => setIsOpen(false)}>
              <span className="text-[var(--accent)]">04</span> Skills
            </NavLink>
            <NavLink href="#contact" onClick={() => setIsOpen(false)}>
              <span className="text-[var(--accent)]">05</span> Contact
            </NavLink>
            <motion.button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${isLight ? "night" : "day"} theme`} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              {isLight ? <Moon size={14} /> : <Sun size={14} />}
              {isLight ? "Night" : "Day"}
            </motion.button>
            <motion.a
              href="#work"
              target="_blank"
              rel="noopener noreferrer"
              className="outline-cta px-4 py-2 text-sm"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;

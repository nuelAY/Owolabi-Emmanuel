"use client";
import React, { useEffect, useState } from "react";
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

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const useLightTheme = savedTheme ? savedTheme === "light" : prefersLight;
    setIsLight(useLightTheme);
    document.documentElement.dataset.theme = useLightTheme ? "light" : "dark";
  }, []);

  const toggleTheme = () => {
    const nextIsLight = !isLight;
    setIsLight(nextIsLight);
    document.documentElement.dataset.theme = nextIsLight ? "light" : "dark";
    window.localStorage.setItem("portfolio-theme", nextIsLight ? "light" : "dark");
  };

  return (
    <nav className="site-header fixed top-0 w-full z-50 font-mono">
      <div
        className="container mx-auto max-w-7xl px-6 md:px-10 py-3 flex justify-between items-center"
        style={{
          fontFamily: "'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace",
        }}
      >
        {/* Logo */}
        <div className="flex-shrink-0 scale-75 origin-left">
          <Link href="/">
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
            <NavLink href="#contact">
              <span className="text-[var(--accent)]">05</span> Contact
            </NavLink>
          </div>

          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${isLight ? "night" : "day"} theme`}>
            {isLight ? <Moon size={14} /> : <Sun size={14} />}
            {isLight ? "Night" : "Day"}
          </button>

          <a
            href="https://drive.google.com/file/d/1GnlHmrS-b6nUZpZVWldpP1Y3LPzeYFcz/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="outline-cta px-4 py-2 text-sm"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-[var(--foreground)]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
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
            <NavLink href="#contact" onClick={() => setIsOpen(false)}>
              <span className="text-[var(--accent)]">05</span> Contact
            </NavLink>
            <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${isLight ? "night" : "day"} theme`}>
              {isLight ? <Moon size={14} /> : <Sun size={14} />}
              {isLight ? "Night" : "Day"}
            </button>
            <a
              href="https://drive.google.com/file/d/1TD93hj7TOXJCs5L-mD7Mz75YRNGSFupC/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="outline-cta px-4 py-2 text-sm"
            >
              Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;

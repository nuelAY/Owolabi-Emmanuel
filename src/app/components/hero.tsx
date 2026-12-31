'use client';

import { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import ThreeAccentScene from "./ThreeAccentScene";

const fullText = "Owolabi Emmanuel.";

const HeroSection: React.FC = () => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let index = 0;
    let isDeleting = false;
    let stopped = false;
    let timeout: number;

    const showFullName = () => {
      stopped = true;
      window.clearTimeout(timeout);
      setDisplayText(fullText);
    };

    const typeNext = () => {
      if (stopped) return;

      if (!isDeleting && index < fullText.length) {
        index += 1;
        setDisplayText(fullText.slice(0, index));
        timeout = window.setTimeout(typeNext, 150);
      } else if (!isDeleting) {
        isDeleting = true;
        timeout = window.setTimeout(typeNext, 3000);
      } else if (index > 0) {
        index -= 1;
        setDisplayText(fullText.slice(0, index));
        timeout = window.setTimeout(typeNext, 50);
      } else {
        isDeleting = false;
        timeout = window.setTimeout(typeNext, 150);
      }
    };

    if (motionPreference.matches) {
      showFullName();
    } else {
      timeout = window.setTimeout(typeNext, 150);
    }

    const handleMotionPreferenceChange = () => {
      if (motionPreference.matches) showFullName();
    };
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      stopped = true;
      window.clearTimeout(timeout);
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
    };
  }, []);

  return (
    <section className="relative flex min-h-[92vh] flex-col justify-center px-2 pb-20 pt-32 text-left md:min-h-screen md:px-12 lg:px-20">
      <ThreeAccentScene
        variant="hero"
        className="absolute right-0 top-[42%] z-0 h-40 w-40 -translate-y-1/2 opacity-40 sm:h-56 sm:w-56 sm:opacity-35 md:h-72 md:w-72 lg:h-96 lg:w-96"
      />
      <div className="relative z-10 mb-8 flex items-center gap-3">
        <span className="h-px w-10 bg-[var(--accent)]" />
        <p className="section-kicker">Software engineer · Nigeria</p>
      </div>

      <p className="relative z-10 mb-2 text-lg text-[var(--muted)] sm:text-2xl">Hello, I&apos;m</p>
      <h1 className="relative z-10 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.07em] text-[var(--foreground)] sm:text-7xl md:text-8xl lg:text-[7.5rem]">
        <span className="sr-only">{fullText}</span>
        <span aria-hidden="true">{displayText}</span>
        <span className="ml-1 text-[var(--accent)] animate-pulse" aria-hidden="true">|</span>
      </h1>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-10 mt-7 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.055em] text-[var(--muted)] sm:text-4xl md:text-5xl"
      >
        I build scalable digital products, from intuitive interfaces to complex application experiences.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="body-copy relative z-10 mt-7 max-w-xl text-base sm:text-lg"
      >
        I&apos;m a Software Engineer specialising in React, Next.js, React Native and TypeScript. I build responsive web and mobile applications, integrate APIs, and turn complex product requirements into reliable, user-focused software.
      </motion.p>

      <div className="relative z-10 mt-9 flex flex-wrap items-center gap-5">
        <motion.a
          href="#work"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="outline-cta px-5 py-3 text-sm font-medium"
        >
          Explore selected work <span aria-hidden="true">↘</span>
        </motion.a>
        <motion.a
          href="#contact"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.97 }}
          className="accent-link text-sm"
        >
          Get in touch <span aria-hidden="true">↗</span>
        </motion.a>
      </div>

      <p className="section-kicker absolute bottom-10 right-2 hidden md:block">
        Portfolio / 2026
      </p>
    </section>
  );
};

export default HeroSection;

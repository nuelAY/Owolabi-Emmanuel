'use client';

import Link from "next/link";
import { useState, useEffect } from 'react';

const HeroSection: React.FC = () => {
  const fullText = "Owolabi Emmanuel.";
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (!isDeleting && index < fullText.length) {
      timeout = setTimeout(() => {
        setDisplayText(fullText.substring(0, index + 1));
        setIndex(index + 1);
      }, 150);
    } else if (!isDeleting && index === fullText.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 3000);
    } else if (isDeleting && index > 0) {
      timeout = setTimeout(() => {
        setDisplayText(fullText.substring(0, index - 1));
        setIndex(index - 1);
      }, 50);
    } else if (isDeleting && index === 0) {
      // Finished deleting, start typing again
      setIsDeleting(false);
    }

    return () => clearTimeout(timeout);
  }, [index, isDeleting, fullText]);

  return (
    <section className="relative flex min-h-[92vh] flex-col justify-center px-2 pb-20 pt-32 text-left md:min-h-screen md:px-12 lg:px-20">
      <div className="mb-8 flex items-center gap-3">
        <span className="h-px w-10 bg-[var(--accent)]" />
        <p className="section-kicker">Software engineer · Nigeria</p>
      </div>

      <p className="mb-2 text-lg text-[var(--muted)] sm:text-2xl">Hello, I&apos;m</p>
      <h1 className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.07em] sm:text-7xl md:text-8xl lg:text-[7.5rem]">
        <span className="text-[var(--foreground)]">{displayText}</span>
        <span className="ml-1 text-[var(--accent)] animate-pulse">|</span>
      </h1>
      <h2 className="mt-7 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.055em] text-[var(--muted)] sm:text-4xl md:text-5xl">
        I build thoughtful digital products for web and mobile.
      </h2>

      <p className="body-copy mt-7 max-w-xl text-base sm:text-lg">
        I&apos;m a software engineer focused on building accessible,
        human-centered experiences that make complex things feel simple.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-5">
        <Link href="#work" className="outline-cta px-5 py-3 text-sm font-medium">
          Explore selected work <span aria-hidden="true">↘</span>
        </Link>
        <Link href="#contact" className="accent-link text-sm">
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <p className="section-kicker absolute bottom-10 right-2 hidden md:block">
        Portfolio / 2026
      </p>
    </section>
  );
};

export default HeroSection;

"use client";

import React from "react";
import { motion } from "framer-motion";
import ThreeAccentScene from "./ThreeAccentScene";

const Footer: React.FC = () => {
  return (
    <>
      <motion.section
        id="contact"
        className="relative scroll-mt-28 border-t border-[var(--line)] py-24 text-center"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <ThreeAccentScene
          variant="archive"
          className="absolute right-0 top-10 h-20 w-20 opacity-50 sm:h-32 sm:w-32 sm:opacity-60"
        />
        <p className="section-kicker mb-4">05 / What&apos;s next?</p>
        <h2 className="section-heading mt-2">Let&apos;s make something matter.</h2>
        <p className="body-copy mx-auto mt-5 max-w-xl">
          I’m currently looking for new opportunities. My inbox
          is always open. Whether you have a question or just want to say hi,
          I’ll try my best to get back to you!
        </p>
        <motion.a
          href="mailto:nuelay99@gmail.com"
          rel="noopener noreferrer"
          className="outline-cta mt-8 inline-block px-6 py-3 text-sm"
          whileHover={{ y: -4, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Say hello <span aria-hidden="true">↗</span>
        </motion.a>
      </motion.section>
      <footer className="border-t border-[var(--line)] py-6 text-center text-xs text-[var(--muted)]">
        Designed &amp; built by Owolabi Emmanuel · 2026
      </footer>
    </>
  );
};

export default Footer;

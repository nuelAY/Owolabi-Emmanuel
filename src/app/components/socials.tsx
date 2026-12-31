"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope } from "react-icons/fa";

const socialLinks = [
  {
    href: "https://github.com/P-Moriarty",
    icon: <FaGithub size={24} />,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/emmanuel-owolabi-870b28175",
    icon: <FaLinkedin size={24} />,
    label: "LinkedIn",
  },
  {
    href: "https://x.com/Aynuel99",
    icon: <FaTwitter size={24} />,
    label: "Twitter",
  },
  {
    href: "https://www.instagram.com/i_amnuel?igsh=OWd6cHVlcm50cjVs&utm_source=qr",
    icon: <FaInstagram size={24} />,
    label: "Instagram",
  },
];

const SocialLinks: React.FC = () => {
  return (
    <>
      {/* Left Side Social Links */}
      <div className="fixed left-5 top-3/4 z-20 hidden -translate-y-1/2 flex-col space-y-6 text-[var(--muted)] md:flex">
        {socialLinks.map(({ href, icon, label }) => (
          <motion.a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="accent-link transition duration-300"
            whileHover={{ scale: 1.18, x: 3 }}
            whileTap={{ scale: 0.92 }}
          >
            {icon}
          </motion.a>
        ))}
        <div className="mx-auto mt-2 h-24 w-px bg-[var(--line)]"></div>
      </div>

      <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 md:hidden">
        <div className="flex items-center gap-6 rounded-full border border-[var(--line)] bg-[var(--surface)]/95 px-6 py-3 text-[var(--muted)] shadow-lg backdrop-blur">
          {socialLinks.map(({ href, icon, label }) => (
            <motion.a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="accent-link transition duration-300"
              whileHover={{ scale: 1.18, y: -2 }}
              whileTap={{ scale: 0.92 }}
            >
              {icon}
            </motion.a>
          ))}
          <motion.a
            href="mailto:nuelay99@gmail.com"
            aria-label="Email"
            className="accent-link transition duration-300"
            whileHover={{ scale: 1.18, y: -2 }}
            whileTap={{ scale: 0.92 }}
          >
            <FaEnvelope size={22} />
          </motion.a>
        </div>
      </div>

      {/* Right Side Email */}
      <div className="fixed right-5 top-3/4 z-20 hidden -translate-y-1/2 flex-col items-center space-y-6 text-[var(--muted)] md:flex">
        <motion.a
          href="mailto:nuelay99@gmail.com"
          className="origin-center rotate-90 whitespace-nowrap pb-4 text-xs tracking-wide hover:text-[var(--accent)] transition duration-300"
          aria-label="Email"
          whileHover={{ rotate: 90, color: "var(--accent)" }}
          transition={{ duration: 0.2 }}
        >
          nuelay99@gmail.com
        </motion.a>
        <div className="mx-auto h-24 w-px bg-[var(--line)]"></div>
      </div>
    </>
  );
};

export default SocialLinks;

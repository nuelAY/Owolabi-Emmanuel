"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import ThreeAccentScene from "./ThreeAccentScene";

interface PortfolioProject {
  title: string;
  category: string;
  description: string;
  techStack: string[];
  image?: string;
  imageAlt?: string;
  live?: string;
  github?: string;
}

const projects: PortfolioProject[] = [
  {
    title: "Montra",
    category: "Cross-border fintech · Mobile application",
    description:
      "A cross-border fintech app for multi-currency wallets, transfers, currency swaps, bill payments, savings goals, and rewards. Contributions include app-wide light/dark theming, biometric login and transaction authorization, secure PIN handling, push notifications, and API-driven authentication and payment flows.",
    techStack: [
      "Expo SDK 54",
      "React Native",
      "TypeScript",
      "expo-router",
      "TanStack Query",
      "Axios",
      "Zod",
      "NativeWind",
      "expo-secure-store",
      "expo-local-authentication",
    ],
    image: "/image/Montra-banner.svg",
    imageAlt: "Montra fintech app concept banner featuring a wallet and secure transfer interface",
    github: "https://github.com/P-Moriarty/Montra",
  },
  {
    title: "Orbit 3D",
    category: "Interactive storefront · 3D product experience",
    description:
      "A responsive storefront concept for four fictional sound devices: Orbit Pulse, Orbit Monitor, Orbit Vinyl, and Orbit One. Explore products with search and filters, touch-friendly 3D previews, configurable finishes, comparisons, and a local-only demo cart and checkout. No products are sold or shipped, and checkout does not process payments or create real orders.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "Drei",
      "Tailwind CSS 4",
    ],
    image: "/image/ORBIT.png",
    imageAlt: "Orbit 3D concept storefront and headphone configurator",
    github: "https://github.com/P-Moriarty/ORBIT",
    live: "https://orbits3d.netlify.app/",
  },
  {
    title: "DevMetrics",
    category: "Developer productivity · GitHub analytics",
    description:
      "A developer analytics dashboard that connects to GitHub and turns repository activity into performance insights. Includes data visualizations and dashboard views for exploring development activity.",
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Express",
      "NextAuth.js",
      "Recharts",
      "Octokit",
    ],
    image: "/image/Devmetrics.png",
    imageAlt: "DevMetrics GitHub analytics dashboard",
    github: "https://github.com/nuelAY/DevMetrics",
    live: "https://dev-metrics-tau.vercel.app/",
  },
  {
    title: "Owodex",
    category: "Financial services · Discovery directory",
    description:
      "A responsive directory for discovering financial service providers in Nigeria, with search and filtering to help users find relevant services and compare available options.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Shadcn",
    ],
    image: "/image/Owodex.png",
    imageAlt: "Owodex financial services directory",
    github: "https://github.com/nuelAY/Owodex",
    live: "https://owodex.vercel.app/",
  },
];

const ProjectCard: React.FC = () => {
  return (
    <section
      className="scroll-mt-28 border-t border-[var(--line)] py-24 lg:px-20"
      id="work"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-14">
          <p className="section-kicker mb-4">03 / Selected work</p>
          <h2 className="section-heading" id="work-heading">
            Engineering that makes a difference.
          </h2>
          <ThreeAccentScene
            variant="projects"
            className="absolute -right-1 -top-4 h-20 w-20 opacity-50 sm:-right-2 sm:-top-10 sm:h-40 sm:w-40 sm:opacity-80"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const isFeatured = index < 2;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
                whileHover={{ y: -5 }}
                className={`surface-card group overflow-hidden rounded-2xl ${
                  isFeatured ? "md:col-span-2" : ""
                }`}
              >
                <div className={isFeatured ? "md:grid md:grid-cols-2" : ""}>
                  <div
                    className={`relative aspect-[16/10] overflow-hidden bg-[var(--surface-raised)] ${
                      isFeatured ? "md:aspect-auto md:min-h-[22rem]" : ""
                    }`}
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={`${project.title} screenshot not yet provided`}
                        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--accent)_12%,var(--surface-raised)),var(--surface-raised)_72%)] p-6 text-center"
                      >
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                          {project.category}
                        </span>
                        <span className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
                          {project.title}
                        </span>
                        <span className="text-xs text-[var(--muted)]">
                          Project screenshot to be added
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-col p-5 sm:p-7">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <p className="section-kicker">
                        {isFeatured ? "Featured project" : "Selected project"} · 0
                        {index + 1}
                      </p>
                      <span className="rounded-full border border-[var(--line)] px-3 py-1.5 text-[11px] text-[var(--muted)]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold tracking-[-0.05em] text-[var(--foreground)] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="body-copy mt-4 text-sm leading-7">
                      {project.description}
                    </p>

                    <ul
                      className="mt-5 flex flex-wrap gap-2"
                      aria-label={`${project.title} technology stack`}
                    >
                      {project.techStack.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-full bg-[var(--surface-raised)] px-3 py-1.5 font-mono text-[11px] text-[var(--muted)]"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>

                    {(project.live || project.github) && (
                      <div className="mt-auto flex flex-wrap gap-3 pt-7">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="outline-cta inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm"
                          >
                            Live Demo <FaExternalLinkAlt aria-hidden="true" size={12} />
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="accent-link inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 text-sm hover:border-[var(--accent)]"
                          >
                            <FaGithub aria-hidden="true" /> Source Code
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectCard;

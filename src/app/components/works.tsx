"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThreeAccentScene from "./ThreeAccentScene";

interface JobDetail {
  company: string;
  url?: string;
  location?: string;
  position: string;
  period: string;
  responsibilities: string[];
  technologies?: string[];
}

const jobDetails: JobDetail[] = [
  {
    company: "SkilLoop",
    url: "https://www.skil-loop.com/",
    location: "Lagos State",
    position: "Frontend Engineer",
    period: "June 2026 - Present",
    responsibilities: [
      "Developed core peer-to-peer skill-exchange flows for skill discovery and matching, onboarding, session requests, scheduling, and session management.",
      "Integrated REST APIs and Supabase Auth for email/password and Google OAuth sign-in; organized persistent application and authentication state with modular Zustand stores.",
      "Implemented in-browser live sessions with the Zoom Meetings Web SDK, including role-aware host/requester flows and ZAK authentication.",
      "Built administration and analytics interfaces for managing users, sessions, requests, feedback, projects, and skills, using Recharts for data visualizations.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Supabase",
      "REST APIs",
      "Zoom Web SDK",
      "Jitsi",
      "Framer Motion",
      "Recharts",
    ],
  },
  {
    company: "CardicApp",
    url: "https://www.cardicapp.com/",
    position: "React Native Developer",
    period: "December 2025 - May 2026",
    responsibilities: [
      "Built a staged KYC flow covering BVN/NIN verification and secure identity-document uploads.",
      "Developed gift-card and crypto trading screens with a live-rate calculator and RTK Query data synchronization.",
      "Added real-time trade updates and in-app chat using Socket.io and Firebase Cloud Messaging.",
      "Implemented biometric sign-in, protected local storage, push notifications, and referral flows in the mobile app.",
    ],
    technologies: [
      "React Native",
      "RTK Query",
      "Socket.io",
      "Firebase Cloud Messaging",
      "MMKV",
      "Encrypted Storage",
      "React Navigation",
      "Reanimated",
    ],
  },
  {
    company: "ProductStudioHQ",
    url: "https://www.theproductstudiohq.com/",
    position: "Frontend Engineer",
    period: "September 2025 - December 2025",
    responsibilities: [
      "Contributed frontend features and UI improvements to Bvndle, a loyalty-as-a-service product.",
      "Managed application state and API data caching with Redux Toolkit and RTK Query.",
      "Worked with design, backend, and product teammates to turn product requirements into maintainable web features; clarified RTK Query usage and API debugging.",
    ],
    technologies: ["React", "Redux", "Redux Toolkit", "RTK Query"],
  },
  // {
  //   company: "The Intern Place",
  //   position: "Volunteer Frontend Developer",
  //   period: "June 2024 - December 2024",
  //   responsibilities: [
  //     "Built responsive web application interfaces and collaborated with UX designers on user-focused implementation.",
  //     "Participated in code reviews to improve code quality and consistency.",
  //   ],
  // },
  {
    company: "Instant Fiber Limited",
    url: "https://instantfiber.com.ng/",
    position: "Software Developer Intern",
    period: "April 2024 - June 2025",
    responsibilities: [
      "Contributed production code and R&D alongside the lead engineer, collaborating with design, product, and engineering teammates.",
      "Worked on the mobile application using React Native and Gluestack, with Redux for API-driven state.",
    ],
    technologies: ["React Native", "Gluestack", "Redux", "Python"],
  },
  {
    company: "Olmec Entertainment",
    url: "https://www.olmec-entertainment.com/",
    position: "Wordpress Developer",
    period: "January 2026 - March 2026",
    responsibilities: [
      "Editing and managing existing WordPress pages without breaking live content.",
      "Building and updating navigation menus, including adding new pages to the header.",
      "Clearing plugin and hosting cache (WP-Optimize, hosting dashboard.)",
      "Debugging issues caused by caching, layouts, and theme defaults.",
    ],
  },
];

const JobExperience: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<JobDetail>(jobDetails[0]);

  return (
    <section className="w-full scroll-mt-28 border-t border-[var(--line)] lg:px-20 py-24" id="experience">
      {/* Section Title */}
      <div className="relative mb-10">
        <p className="section-kicker mb-4">02 / Experience</p>
        <h2 className="section-heading">Where I&apos;ve worked</h2>
        <ThreeAccentScene
          variant="experience"
          className="absolute -right-2 -top-5 h-20 w-20 opacity-50 sm:-right-4 sm:-top-10 sm:h-36 sm:w-36 sm:opacity-80 lg:right-0"
        />
      </div>

      {/* Experience Content */}
      <div className="flex w-full flex-col gap-6 text-[var(--muted)] md:flex-row md:gap-8">
        {/* Sidebar - Company List */}
        <div
          role="group"
          className="flex gap-2 overflow-x-auto pb-2 md:w-1/4 md:flex-col md:overflow-visible md:border-l md:border-[var(--line)] md:pb-0"
          aria-label="Experience positions"
        >
          {jobDetails.map((job) => (
            <button
              key={job.company}
              type="button"
              aria-pressed={selectedJob.company === job.company}
              className={`shrink-0 whitespace-nowrap rounded-lg border px-4 py-3 text-left text-sm transition-all duration-200 md:w-full md:rounded-l-none md:rounded-r-lg md:border-l-2 md:border-y-0 md:border-r-0 ${selectedJob.company === job.company
                  ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)] md:-ml-px"
                  : "border-[var(--line)] text-[var(--muted)] hover:border-[var(--accent)] hover:bg-[var(--surface)] hover:text-[var(--foreground)] md:border-transparent"
                }`}
              onClick={() => setSelectedJob(job)}
            >
              {job.company}
            </button>
          ))}
        </div>

        {/* Job Details Section */}
        <div className="surface-card min-w-0 flex-1 overflow-hidden rounded-2xl p-5 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedJob.company}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
          <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="section-kicker mb-2">{selectedJob.position}</p>
              <h3 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
                {selectedJob.url ? (
                  <a
                    href={selectedJob.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-link hover:underline"
                  >
                    {selectedJob.company}
                  </a>
                ) : (
                  selectedJob.company
                )}
              </h3>
              {selectedJob.location && (
                <p className="mt-2 text-sm text-[var(--muted)]">{selectedJob.location}</p>
              )}
            </div>
            <p className="w-fit shrink-0 rounded-full border border-[var(--line)] px-3 py-2 font-mono text-xs text-[var(--muted)]">
              {selectedJob.period}
            </p>
          </div>
          {selectedJob.technologies && (
            <div className="flex flex-wrap gap-2 py-5" aria-label="Technologies used">
              {selectedJob.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full bg-[var(--surface-raised)] px-3 py-1.5 font-mono text-[11px] text-[var(--muted)]"
                >
                  {technology}
                </span>
              ))}
            </div>
          )}
          <ul className="space-y-4 pt-5 text-sm leading-relaxed sm:text-base">
            {selectedJob.responsibilities.map((responsibility, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="mt-1 text-[var(--accent)]">↗</span>
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default JobExperience;

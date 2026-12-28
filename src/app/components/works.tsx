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
    location: "Lagos State",
    position: "Frontend Developer",
    period: "June 2026 - Present",
    responsibilities: [
      "Built and contributed to the frontend of SkilLoop, a peer-to-peer skill exchange platform.",
      "Developed skill discovery and matching, profile onboarding, session requests, scheduling, and session management.",
      "Integrated the Zoom Meetings Web SDK for in-browser live sessions, including role-aware host and requester flows and ZAK authentication.",
      "Built an admin dashboard to manage users, sessions, requests, feedback, projects, and technical skills.",
      "Created responsive, mobile-first interfaces with desktop and mobile navigation.",
      "Organized application state into modular Zustand stores, with persistence for authentication and application state.",
      "Integrated REST APIs and Supabase Auth, including email/password and Google OAuth authentication.",
      "Built analytics dashboards and data visualizations with Recharts, maintaining a strict TypeScript codebase across 40+ pages and 13+ state stores.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Supabase",
      "Zoom Web SDK",
      "Jitsi",
      "Framer Motion",
      "Recharts",
      "REST APIs",
    ],
  },
  // {
  //   company: "Cardic",
  //   url: "https://www.cardicapp.com/",
  //   position: "React Native Developer",
  //   period: "December 2025 - May 2026",
  //   responsibilities: [
  //     "Engineered a modular 6-level KYC verification system integrating BVN and NIN verification, secure document uploads(Government IDs, Utility Bills), and persistent state logic to manage sequential compliance workflows.",
  //     "Built a digital asset trading interface for Gift Cards and Crypto with real-time pricing using a Live Rate Calculator and efficient data synchronization via RTK Query.",
  //     "Implemented real-time trade updates and in-app chat using Socket.io and Firebase Cloud Messaging, improving transaction transparency and user interaction. ",
  //     "Strengthened platform security by integrating biometric authentication (Fingerprint/FaceID) and secure local storage with MMKV and Encrypted Storage for sensitive data protection.",
  //     "Developed a high-performance mobile UI with React Native, responsive design systems, push notifications, referral features, and optimized navigation using React Navigation and Reanimated."
  //   ],
  // },
  {
    company: "Product Studio",
    url: "https://www.theproductstudiohq.com/",
    position: "Frontend Developer",
    period: "September 2025 - December 2025",
    responsibilities: [
      "Worked on the development of Bvndle LAAS(Loyalty as a service) by enabling performance enhancements and seamless UI/UX.",
      "Worked closely with UI/UX designers, backend developers, and product managers to align web features with user requirements and business goals.",
      "Leveraged Redux, ReduxTooklkit for efficient application state management, and also caching necessary datas when needed ,ensuring smooth and responsive user experiences.",
      "Improved developer clarity around RTK Query usage and API debugging",
    ],
  },
  {
    company: "Instant Fiber",
    url: "https://instantfiber.com.ng/",
    position: "Software Engineer Intern",
    period: "April 2024 - June 2025",
    responsibilities: [
      "Deliver high-quality, robust production code for a diverse array of projects.",
      "Work alongside the lead engineer to lead research and development.",
      "Collaborate with designers, project managers, and engineers to create production-ready solutions.",
      " Worked on the mobile application with React Native and Python with frameworks like Gluestack, and also using Redux for API calls.",
    ],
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
  // {
  //   company: "The Intern Place",
  //   position: "Frontend Developer Volunteer",
  //   period: "June 2024 - December 2024",
  //   responsibilities: [
  //     "Built responsive web applications using modern JavaScript frameworks.",
  //     "Conducted code reviews and improved overall code quality.",
  //     "Collaborated with UX designers to create user-friendly interfaces.",
  //   ],
  // },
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
          className="absolute -right-4 -top-10 hidden h-36 w-36 opacity-80 sm:block lg:right-0"
        />
      </div>

      {/* Experience Content */}
      <div className="flex w-full flex-col gap-8 text-[var(--muted)] md:flex-row">
        {/* Sidebar - Company List */}
        <div className="flex gap-2 overflow-x-auto border-b border-[var(--line)] pb-2 md:w-1/4 md:flex-col md:overflow-visible md:border-b-0 md:border-l md:pb-0">
          {jobDetails.map((job) => (
            <button
              key={job.company}
              className={`shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-left font-mono text-xs transition-all duration-300 md:w-full md:border-b-0 md:border-l-2 md:text-sm ${selectedJob.company === job.company
                  ? "border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)] md:-ml-px"
                  : "border-transparent text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                }`}
              onClick={() => setSelectedJob(job)}
            >
              {job.company}
            </button>
          ))}
        </div>

        {/* Job Details Section */}
        <div className="surface-card md:w-3/4 overflow-hidden p-6 sm:p-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selectedJob.company}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
          <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
            {selectedJob.position}{" "}
            <span className="text-[var(--accent)]">
              @{" "}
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
            </span>
          </h2>
          <p className="section-kicker mb-2 mt-3">{selectedJob.period}</p>
          {selectedJob.location && (
            <p className="mb-5 text-sm text-[var(--muted)]">{selectedJob.location}</p>
          )}
          {selectedJob.technologies && (
            <p className="mb-6 border-y border-[var(--line)] py-4 text-xs leading-relaxed text-[var(--muted)]">
              Tech stack: {selectedJob.technologies.join(" · ")}
            </p>
          )}
          <ul className="space-y-4 text-sm leading-relaxed sm:text-base">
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

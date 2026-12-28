import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import ThreeAccentScene from "./ThreeAccentScene";

const projects = [
  {
    title: "DevMetrics",
    description:
      "DevMetrics transforms your raw GitHub activity into meaningful, beautiful performance intelligence.",
    techStack: ["Next Js", "Typescript", "React", "Tailwind CSS", "Framer", "Lucide React", "MongoDB", "Express Js", "NextAuth.js", "Recharts", "Octokit" ],
    image: "/image/Devmetrics.png",
    github: "https://github.com/nuelAY/DevMetrics",
    live: "https://dev-metrics-tau.vercel.app/",
  },
  {
    title: "ORBIT",
    description:
      "Orbit 3D is a responsive, interactive concept storefront for a fictional collection of sound devices. It combines product discovery, real-time 3D previews, product configuration, and a local-only demo shopping flow.",
    techStack: ["Next Js", "Typescript", "Three.js", "Tailwind CSS", "posthog"],
    image: "/image/ORBIT.png",
    github: "https://github.com/P-Moriarty/ORBIT",
    live: "https://orbits3d.netlify.app/",
  },
  // {
  //   title: "Cardtonic Clone",
  //   description:
  //     "A clone or demo web version of a brand called Cadtonic which I was just using as practice",
  //   techStack: ["VS Code", "Swiper", "React", "Styled-components", "Framer"],
  //   image: "/image/project-img4.png",
  //   github: "https://github.com/nuelAY/Cardtonic-Clone",
  //   live: "https://cardtonic-clone-five.vercel.app/",
  // },
  {
    title: "A Portfolio Template",
    description:
      "A minimal, dark blue theme for VS Code, Sublime Text, Atom, iTerm, and more. Available on Visual Studio Marketplace, Package Control, Atom Package Manager, and npm.",
    techStack: ["VS Code", "HTML", "CSS", "JavaScript"],
    image: "/image/project-img2.png",
    github: "https://github.com/nuelAY/Portfilio-project",
    live: "http://portfilio-project.vercel.app/",
  },
  // {
  //   title: "Owodex",
  //   description:
  //     "Owodex is a fully responsive web directory for money services that allows users to explore financial service providers in Nigeria. It serves as a listing platform for currency exchanges, showing verified vendors and contact options.",
  //   techStack: ["VS Code", "Tailwind CSS", "Next JS", "TypeScript", "Framer Motion", "ShadCN"],
  //   image: "/image/Owodex.png",
  //   github: "https://github.com/nuelAY/Owodex",
  //   live: "https://owodex.vercel.app/",
  // },
  // {
  //   title: "Cassidy FX",
  //   description:
  //     "Cassidy FX is a modern, responsive currency exchange platform frontend. It showcases the branding and marketing interface of a cross-border money transfer company with a focus on usability, motion design, and user trust.",
  //   techStack: ["VS Code", "React", "Next JS", "Typescrpt", "Tailwind CSS", "Framer Motion"],
  //   image: "/image/Cassidy.png",
  //   github: "https://github.com/nuelAY/Cassidy-fx",
  //   live: "https://cassidy-fx.vercel.app/",
  // },
  // {
  //   title: "A Blog App",
  //   description:
  //     "A full-stack blogging platform where users can create, edit, delete, and view blog posts. It features authentication, RESTful APIs, and a functional admin/user interface.",
  //   techStack: ["VS Code", "React/Next Js", "Tailwind CSS", "Redux/Redux toolkit", "Express js", "Mongo DB", "JWT"],
  //   image: "/image/Blog.png",
  //   github: "https://github.com/nuelAY/Blog-App",
  //   live: "https://blog-app-ten-rho-74.vercel.app/",
  // }
];

const ProjectCard: React.FC = () => {
  return (
    <section className="scroll-mt-28 border-t border-[var(--line)] lg:px-20 py-24" id="work">
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-14">
          <p className="section-kicker mb-4">03 / Selected work</p>
          <h2 className="section-heading">Some things I&apos;ve built</h2>
          <ThreeAccentScene
            variant="projects"
            className="absolute -right-2 -top-10 hidden h-40 w-40 opacity-80 sm:block"
          />
        </div>

        {/* Project Cards */}
        <div className="space-y-16 md:space-y-24">
          {projects.map((project, index) => (
            <div
              key={index}
              className="grid w-full items-center gap-6 md:grid-cols-12 md:gap-10"
            >
              {/* Project Image */}
              <div className={`md:col-span-7 ${index % 2 === 1 ? "md:col-start-6 md:row-start-1" : ""}`}>
                <motion.div
                  className="surface-card overflow-hidden p-2"
                  whileHover={{ y: -5, rotateX: 1.5, rotateY: index % 2 === 0 ? -1.5 : 1.5 }}
                  transition={{ type: "spring", stiffness: 240, damping: 20 }}
                  style={{ transformPerspective: 900, transformStyle: "preserve-3d" }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="aspect-[3/2] w-full object-cover transition duration-500 hover:scale-[1.02]"
                  />
                </motion.div>
              </div>

              {/* Project Details */}
              <div className={`space-y-4 md:col-span-5 ${index % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""}`}>
                <p className="section-kicker">Featured project · 0{index + 1}</p>
                <h3 className="text-3xl font-semibold tracking-[-0.05em] text-[var(--foreground)]">{project.title}</h3>

                <div className="surface-card p-5 sm:p-6">
                  <p className="body-copy text-sm">{project.description}</p>
                </div>

                {/* Tech Stack */}
                <p className="text-xs leading-relaxed text-[var(--muted)]">{project.techStack.join(" · ")}</p>

                {/* Icons */}
                <div className="flex gap-5 pt-1 text-[var(--foreground)]">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`} className="accent-link">
                    <FaGithub />
                  </a>
                  <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`} className="accent-link">
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectCard;

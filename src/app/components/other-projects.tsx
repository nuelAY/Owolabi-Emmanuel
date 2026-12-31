"use client"

import { FC, useState } from "react";
import { motion } from "framer-motion";
import { FaFolder, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import ThreeAccentScene from "./ThreeAccentScene";

const allProjects = [
  {
    title: "V1 Portfolio website",
    description:
      "Built a portfolio website with React using Bootstrap as the styling",
    tech: ["React", "Bootstrapo", "email js","Express Js"],
    externalLink: "https://my-work-portfolio-eight.vercel.app/",
    github: "https://github.com/nuelAY/My-WORK-Portfolio",
  },
  {
    title: "Github Finder App",
    description:
      "A single page web app for helping anyone search for a user on github without neccessarily going on github, built with React.js, Firebase, and Tailwind CSS",
    tech: ["Next.js", "Tailwind CSS", "Firebase"],
    externalLink: "http://github-finder-nuelay.vercel.app/",
    github: "https://github.com/nuelAY/Github-Finder",
  },
  {
    title: "Building my First React Native App from a John Traversy Tutorial",
    description:
      "I built a video blog app that allows for saving and creating videos for people to see with React Native, Expo, and Firebase.",
    tech: ["TypeScript", "React Native", "Expo"],
    externalLink: "",
    github: "https://github.com/P-Moriarty/Tut-App",
  },
  {
    title: "Playin Around with Python",
    description: "A quizzler app that generates and asks random questions in form of quizzes from a json data and creating the UI for Tkinter",
    tech: ["Python", "Tkinter"],
    externalLink: "",
    github: "https://github.com/P-Moriarty/quizzler-app-start",
  },
  {
    title: "Todo Mobile",
    description: "A mobile application built with React Native and Python that allows for ctreating and storing todo lists with push notifications that serves as a reminder",
    tech: ["React Native", "Typescript", "Python", "Expo"],
    externalLink: "",
    github: "https://github.com/P-Moriarty/Todo-app",
  },
  {
    title: "TESCO Grocery App",
    description: "A delivery mobile application built with React Native with google authentification, express js and MongoDB as backend and database. That takes a customers order and create the delivery system feel with google api for location and also payment platform with atm card implemented",
    tech: ["React Native", "Typescript", "GoogleOath", "Express Js", "MongoDb"],
    externalLink: "",
    github: "https://github.com/P-Moriarty/TESCO-GROCERY-APP",
  },
];

const NoteworthyProjects: FC = () => {
  const [visibleProjects, setVisibleProjects] = useState(3);

  return (
    <section className="border-t border-[var(--line)] lg:px-20 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-10">
          <p className="section-kicker mb-4">04 / More from the archive</p>
          <h2 className="section-heading mb-3">Other noteworthy projects</h2>
          <p className="body-copy max-w-xl">A few more experiments, tools, and things I&apos;ve learned by building.</p>
          <ThreeAccentScene
            variant="archive"
            className="absolute -right-1 -top-4 h-20 w-20 opacity-50 sm:-right-2 sm:-top-10 sm:h-40 sm:w-40 sm:opacity-80"
          />
        </div>
        <div className="mb-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {allProjects.slice(0, visibleProjects).map((project, index) => (
            <motion.article
              key={index}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="surface-card group flex min-h-64 flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <FaFolder className="text-2xl text-[var(--accent)] transition-transform duration-300 group-hover:rotate-[-12deg] group-hover:scale-110" />
                {project.externalLink && (
                  <a href={project.externalLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live site`} className="accent-link">
                    <FaExternalLinkAlt />
                  </a>
                )}
              </div>
              <h3 className="mt-8 text-lg font-semibold tracking-tight text-[var(--foreground)]">{project.title}</h3>
              <p className="body-copy mt-2 text-sm">{project.description}</p>
              <div className="mt-auto flex flex-wrap gap-x-3 gap-y-2 pt-6 text-xs text-[var(--muted)]">
                {project.tech.map((tech, i) => (
                  <span key={i} className="font-mono">{tech}</span>
                ))}
              </div>
              <div className="mt-5 flex gap-4 text-lg">
                <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`} className="accent-link">
                  <FaGithub />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
        <button
          type="button"
          className="outline-cta px-5 py-3 text-sm"
          onClick={() =>
            setVisibleProjects(visibleProjects < allProjects.length ? allProjects.length : 3)
          }
        >
          {visibleProjects < allProjects.length ? "Show all projects" : "Show fewer projects"}
        </button>
      </div>
    </section>
  );
};

export default NoteworthyProjects;

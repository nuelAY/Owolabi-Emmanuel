"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ThreeAccentScene from "./ThreeAccentScene";

const education = [
  {
    name: "Obafemi Awolowo University",
    detail: "Bachelor of Science, Materials Science and Engineering",
    period: "2017 - 2023",
    image: "/image/oau.png",
  },
  // {
  //   name: "Udacity",
  //   detail: "Nano Degree, Web and Software Development",
  //   period: "2016 - 2017",
  //   mark: "U",
  // },
  // {
  //   name: "Edx",
  //   detail: "Web, Frontend Development",
  //   period: "2016 - 2017",
  //   mark: "edX",
  // },
  // {
  //   name: "Buildspace",
  //   detail: "Software Development",
  //   period: "2022 - 2023",
  //   mark: "B",
  // },
];

const skills = [
  "HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Framer Motion", "Expo", 
  "Next.js", "Node.js", "LLM APIs (Anthropic, OpenAI)",
  "Prompt Engineering", "Redux", "RTK Query", "Tailwind CSS",
  "Chakra UI", "Material UI", "Shadcn", "CI/CD", "three.js", "MySQL", "MongoDB",
  "Git", "Webpack", "Firebase",
];

export default function EducationSkills() {
  return (
    <section
      id="education-skills"
      className="scroll-mt-28 border-t border-[var(--line)] lg:px-20 py-24"
    >
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="section-kicker mb-5">Education</p>
          <h2 className="mb-8 text-[clamp(2.7rem,5vw,4.6rem)] font-medium leading-none tracking-[-0.06em]">
            Where I learned.
          </h2>

          <div className="space-y-3">
            {education.map((item, index) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -3, x: 2 }}
                className="group grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-transparent px-3 py-4 transition-colors hover:border-[var(--line)] hover:bg-[var(--surface)]"
              >
                <div className="grid h-12 w-12 place-items-center rounded-lg border border-[var(--line)] bg-[var(--surface-raised)] text-xs font-bold text-[var(--foreground)]">
                  <Image
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    width={48}
                    height={48}
                    sizes="48px"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-medium text-[var(--foreground)] sm:text-lg">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-[var(--muted)]">
                    {item.detail}
                  </p>
                </div>
                <p className="hidden whitespace-nowrap font-mono text-xs text-[var(--muted)] sm:block">
                  {item.period}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        <div>
          <p className="section-kicker mb-5">Skills</p>
          <h2 className="mb-8 text-[clamp(2.7rem,5vw,4.6rem)] font-medium leading-none tracking-[-0.06em]">
            What I work with.
          </h2>

          <div className="relative flex flex-wrap gap-2">
            <ThreeAccentScene
              variant="projects"
              className="absolute -right-1 -top-20 h-20 w-20 opacity-50 sm:-top-36 sm:h-28 sm:w-28 sm:opacity-60"
            />
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.015, 0.45) }}
                whileHover={{ y: -3, scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="rounded-full border border-[var(--line)] px-3 py-2 text-sm text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

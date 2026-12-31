"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ThreeAccentScene from "./ThreeAccentScene";

const slideUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AboutSection: React.FC = () => {
  return (
    <motion.section
      id="about"
      className="flex scroll-mt-28 flex-col-reverse items-center gap-12 border-t border-[var(--line)] py-24 md:flex-row md:gap-16 lg:px-20"
      variants={slideUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div className="md:w-3/5" variants={slideUp}>
        <p className="section-kicker mb-4">01 / A little about me</p>
        <h2 className="section-heading mb-8">Curious by nature.<br />Engineer by craft.</h2>

        <p className="body-copy mt-4">
          I&apos;m Owolabi Emmanuel, a Software Engineer focused on building scalable, accessible and
          user-centred web and mobile applications.
        </p>
        <p className="body-copy mt-4">
          My experience spans frontend engineering, mobile application development and API
          integration. I work primarily with React, Next.js, React Native and TypeScript, with
          practical experience building product features, managing application state, integrating
          authentication systems and developing data-driven interfaces.
        </p>
        <p className="body-copy mt-4">
          I&apos;ve contributed to products across fintech, digital marketplaces and SaaS environments,
          collaborating with teams to translate product requirements into functional, maintainable
          software.
        </p>
        <p className="body-copy mt-4">
          I&apos;m continuously expanding my expertise in backend engineering, system design and
          AI-powered application development, with a particular interest in building products that
          solve real-world problems.
        </p>

      </motion.div>

      <motion.div
        className="surface-card relative h-64 w-64 overflow-hidden p-3 sm:h-80 sm:w-80 md:h-[26rem] md:w-[26rem]"
        variants={slideUp}
        whileHover={{ rotateY: 3, rotateX: -2, y: -4 }}
        whileTap={{ scale: 0.98 }}
        style={{ transformPerspective: 900, transformStyle: "preserve-3d" }}
      >
        <motion.div
          className="h-full w-full object-cover"
          initial={{ scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.1, rotate: 2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          <Image
            src="/image/header-img.gif"
            alt="Portrait of Owolabi Emmanuel"
            width={320}
            height={300}
            sizes="(min-width: 768px) 416px, 256px"
            className="h-full w-full object-cover grayscale-[20%]"
          />
        </motion.div>
        <ThreeAccentScene
          variant="archive"
          className="absolute bottom-3 right-3 h-16 w-16 rounded-full bg-[var(--background)]/70 opacity-80 backdrop-blur-sm"
        />
      </motion.div>
    </motion.section>
  );
};

export default AboutSection;

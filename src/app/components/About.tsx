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
         I enjoy creating things that live on the internet. My interest in web development started back in
          2018 when I decided to try creating a basic landing page — turns out creating tables and buttons taught me a lot about
          HTML & CSS!
        </p>
        <p className="body-copy mt-4">
          Fast-forward to today, and I&apos;ve had the privilege of working at{" "}
          <a className="accent-link" href="https://instantfiber.com.ng/">INSTANTFIBER</a>, <a className="accent-link" href="https://www.theproductstudiohq.com/">PRODUCT STUDIO</a>,{" "}
          <a className="accent-link" href="https://www.olmec-entertainment.com/">OLMEC</a>,and {" "}
          <a className="accent-link" href="https://www.skil-loop.com/">SKILLOOP</a>. {" "}
          {/* <a className="accent-link" href="https://www.cardicapp.com/">CARDIC</a>. */}
          My main focus is building accessible, inclusive products and digital experiences for users while honing other skills I would need to get better as a developer.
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
          <Image src="/image/header-img.gif" alt="Manuel's Profile" width={320} height={300} className="h-full w-full object-cover grayscale-[20%]" />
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

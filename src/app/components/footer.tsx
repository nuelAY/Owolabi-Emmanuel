import React from "react";

const Footer: React.FC = () => {
  return (
    <>
      <section
        id="contact"
        className="scroll-mt-28 border-t border-[var(--line)] py-24 text-center"
      >
        <p className="section-kicker mb-4">05 / What&apos;s next?</p>
        <h2 className="section-heading mt-2">Let&apos;s make something matter.</h2>
        <p className="body-copy mx-auto mt-5 max-w-xl">
          I’m currently looking for new opportunities. My inbox
          is always open. Whether you have a question or just want to say hi,
          I’ll try my best to get back to you!
        </p>
        <a
          href="mailto:nuelay99@gmail.com"
          rel="noopener noreferrer"
          className="outline-cta mt-8 inline-block px-6 py-3 text-sm"
        >
          Say hello <span aria-hidden="true">↗</span>
        </a>
      </section>
      <footer className="border-t border-[var(--line)] py-6 text-center text-xs text-[var(--muted)]">
        Designed &amp; built by Owolabi Emmanuel · 2026
      </footer>
    </>
  );
};

export default Footer;

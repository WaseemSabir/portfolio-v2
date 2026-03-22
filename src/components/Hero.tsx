"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-section-hero"
    >
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[12%] right-[8%] h-28 w-28 rounded-full bg-mint/30 blur-sm lg:h-48 lg:w-48"
        />
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[18%] left-[5%] h-20 w-20 rounded-full bg-coral/25 blur-sm lg:h-36 lg:w-36"
        />
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-[25%] left-[18%] h-14 w-14 border-[3px] border-lavender/40 lg:h-24 lg:w-24"
        />
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute right-[22%] bottom-[28%] h-12 w-12 rounded-full border-[3px] border-sunbeam/40 lg:h-20 lg:w-20"
        />
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-[60%] right-[35%] h-6 w-6 rotate-45 bg-sunbeam/20 lg:h-10 lg:w-10"
        />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-32">
        <div className="max-w-3xl lg:max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6"
          >
            <span className="tag-tilt inline-block rounded-lg border-2 border-mint bg-mint/10 px-4 py-1.5 font-mono text-xs font-500 tracking-wider text-mint">
              SENIOR SOFTWARE ENGINEER
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="font-heading text-5xl leading-[1.08] font-800 text-always-light sm:text-7xl lg:text-[6rem] xl:text-[7rem]"
          >
            Hi, I&apos;m{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Waseem</span>
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: "105%" }}
                transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
                className="absolute bottom-1 left-[-2%] z-0 h-[35%] bg-coral/40 sm:bottom-2"
              />
            </span>
            <br />
            <span className="text-mint">& I build things</span>
            <br />
            <span className="text-always-light/70">that scale.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 max-w-2xl text-lg leading-relaxed text-always-light/50 lg:text-xl"
          >
            Currently building distribution infrastructure at{" "}
            <span className="font-600 text-sunbeam">Tajir (YC W20)</span>
            , serving 100k+ stores across Pakistan. I obsess over
            clean architecture and products that genuinely solve problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-12 flex flex-wrap items-center gap-5"
          >
            <MagneticButton
              onClick={scrollToAbout}
              className="brutal-btn rounded-xl bg-mint px-10 py-5 font-heading text-base font-700 text-always-dark"
            >
              See my work ↓
            </MagneticButton>
            <MagneticButton
              as="a"
              href="/Waseem_Sabir_Senior_Full_Stack_Software_Engineer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn rounded-xl bg-always-light px-10 py-5 font-heading text-base font-700 text-always-dark"
            >
              Resume ↗
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] tracking-[0.15em] text-always-light/30 uppercase">
            scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-always-light/30 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

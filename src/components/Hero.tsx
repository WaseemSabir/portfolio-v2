"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import DeskScene from "./DeskScene";
import profile from "@/content/profile.json";

export default function Hero() {
  const scrollToExperience = () => {
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
  };

  const blurbParts = profile.hero.blurb.split(profile.hero.blurbHighlight);

  return (
    <section
      id="hero"
      className="relative flex h-screen w-full items-center overflow-hidden bg-section-hero"
    >
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute inset-0">
        {/* Mint blob — top-right edge, peeks out past desk scene */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] right-[3%] h-28 w-28 rounded-full bg-mint/30 blur-sm lg:h-40 lg:w-40"
        />
        {/* Coral blob — bottom-left, frames text column */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[18%] left-[5%] h-20 w-20 rounded-full bg-coral/25 blur-sm lg:h-32 lg:w-32"
        />
        {/* Lavender square — upper-left edge, visible rotation */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] left-[4%] h-14 w-14 border-[3px] border-lavender/40 lg:h-20 lg:w-20"
        />
        {/* Sunbeam ring — right edge, mid-height */}
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute right-[2%] top-[55%] h-12 w-12 rounded-full border-[3px] border-sunbeam/40 lg:h-16 lg:w-16"
        />
        {/* Sunbeam diamond — center gap between columns */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute top-[55%] left-[48%] h-6 w-6 rotate-45 bg-sunbeam/20 lg:h-8 lg:w-8"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-8 lg:px-16">
        <div className="flex items-center gap-8 lg:gap-14">
          {/* Left: Text content */}
          <div className="w-full lg:w-[55%]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-5"
            >
              <span className="tag-tilt inline-block rounded-lg border-2 border-mint bg-mint/10 px-4 py-1.5 font-mono text-xs font-500 tracking-wider text-mint">
                {profile.title.toUpperCase()}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="font-heading text-4xl leading-[1.1] font-800 text-always-light sm:text-5xl lg:text-[4.5rem] xl:text-[5.5rem]"
            >
              Hi, I&apos;m{" "}
              <span className="relative inline-block">
                <span className="relative z-10">{profile.name.first}</span>
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "105%" }}
                  transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
                  className="absolute bottom-0.5 left-[-2%] z-0 h-[35%] bg-coral/40 sm:bottom-1"
                />
              </span>
              <br />
              <span className="text-mint">{profile.hero.tagline[0]}</span>
              <br />
              <span className="text-always-light/70">
                {profile.hero.tagline[1]}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-always-light/50 lg:mt-8 lg:text-lg"
            >
              {blurbParts[0]}
              <span className="font-600 text-sunbeam">
                {profile.hero.blurbHighlight}
              </span>
              {blurbParts[1]}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={scrollToExperience}
                className="brutal-btn rounded-xl bg-mint px-8 py-4 font-heading text-sm font-700 text-always-dark lg:px-10 lg:py-5 lg:text-base"
              >
                See my work ↓
              </MagneticButton>
              <MagneticButton
                as="a"
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn rounded-xl bg-always-light px-8 py-4 font-heading text-sm font-700 text-always-dark lg:px-10 lg:py-5 lg:text-base"
              >
                Resume ↗
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right: Interactive desk scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="hidden lg:flex lg:w-[45%] items-center justify-center"
          >
            <DeskScene />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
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

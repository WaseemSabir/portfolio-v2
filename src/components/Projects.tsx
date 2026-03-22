"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import projectData from "@/data/projects.json";
import TiltCard from "./TiltCard";

const COLOR_MAP: Record<string, string> = {
  mint: "bg-mint",
  coral: "bg-coral",
  lavender: "bg-lavender",
};

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`h-5 w-5 ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M7 17L17 7M17 7H7M17 7v10"
      />
    </svg>
  );
}

export default function Projects() {
  const [showOther, setShowOther] = useState(false);

  return (
    <section
      id="work"
      className="relative w-full overflow-hidden bg-section-projects py-32 lg:py-44"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute -left-12 top-20 h-36 w-36 rounded-full bg-dark/5 lg:h-56 lg:w-56" />
      <div className="pointer-events-none absolute -right-8 bottom-16 h-28 w-28 border-[4px] border-dark/8 rotate-12 lg:h-44 lg:w-44" />

      <div className="relative mx-auto max-w-5xl px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <span className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-always-dark px-5 py-2 font-heading text-xs font-700 tracking-wider text-lavender uppercase">
            Selected Work
          </span>
        </motion.div>

        {/* Featured projects */}
        <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
          {projectData.featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: 0.15 * i,
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <TiltCard className="brutal-card group flex h-full flex-col rounded-2xl bg-bg">
                {/* Color bar */}
                <div
                  className={`flex items-center justify-between rounded-t-[calc(1rem-1px)] px-7 py-5 ${COLOR_MAP[project.color] || "bg-mint"}`}
                >
                  <span className="font-mono text-xs font-500 tracking-wider text-always-dark uppercase">
                    {project.tagline}
                  </span>
                  <ArrowIcon className="text-always-dark/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-always-dark" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-7 lg:p-9">
                  <div>
                    <h3 className="font-heading text-2xl font-800 text-dark lg:text-[1.7rem]">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-text-muted lg:text-base">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-2.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border-2 border-dark/10 px-3 py-1 font-mono text-[11px] font-500 text-dark/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Other projects toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <button
            onClick={() => setShowOther(!showOther)}
            className="brutal-btn rounded-xl bg-bg px-8 py-4 font-heading text-sm font-700 text-dark"
          >
            {showOther ? "Show less" : "More projects & open source"} {showOther ? "↑" : "↓"}
          </button>
        </motion.div>

        {/* Other projects grid */}
        <AnimatePresence>
          {showOther && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {projectData.other.map((project, i) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i, duration: 0.4 }}
                    className="group rounded-xl border-2 border-dark/20 bg-bg/70 p-6 transition-all duration-200 hover:border-dark hover:bg-bg"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-heading text-lg font-700 text-dark">
                        {project.title}
                      </h4>
                      {project.metric && (
                        <span className="shrink-0 rounded-full bg-sunbeam/60 px-3 py-1 font-mono text-[10px] font-500 text-always-dark">
                          {project.metric}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((t, j) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] text-text-light"
                        >
                          {t}
                          {j < project.tech.length - 1 && (
                            <span className="ml-2 text-dark/20">&middot;</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

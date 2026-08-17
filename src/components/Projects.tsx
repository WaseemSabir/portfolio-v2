"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import projectData from "@/content/projects.json";
import TiltCard from "./TiltCard";

const COLOR_MAP: Record<string, string> = {
  mint: "bg-mint",
  coral: "bg-coral",
  lavender: "bg-lavender",
  sky: "bg-sky",
  sunbeam: "bg-sunbeam",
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

const allProjects = [...projectData.featured, ...projectData.other];

function ProjectCard({ project }: { project: (typeof allProjects)[number] }) {
  const metric =
    "metric" in project && typeof project.metric === "string"
      ? project.metric
      : null;

  const inner = (
    <TiltCard className="brutal-card group flex h-full flex-col rounded-2xl bg-bg">
      {/* Color bar — fixed min-height so titles align across a row
          even when the tagline wraps to a second line */}
      <div
        className={`flex min-h-[4rem] items-center justify-between rounded-t-[calc(1rem-2.5px)] px-6 py-4 ${COLOR_MAP[project.color] || "bg-mint"}`}
      >
        <span className="font-mono text-xs font-500 tracking-wider text-always-dark uppercase">
          {"tagline" in project ? project.tagline : ""}
        </span>
        <ArrowIcon className="shrink-0 text-always-dark/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-always-dark" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-heading text-xl font-800 text-dark lg:text-2xl">
            {project.title}
          </h3>
          {/* Metric sits on its own row in the same spot on every card.
              Rendered invisibly when absent so descriptions stay aligned. */}
          <div className="mt-2 flex">
            <span
              className={`rounded-md border-2 border-always-dark bg-sunbeam px-2.5 py-0.5 font-mono text-[11px] font-500 text-always-dark ${metric ? "" : "invisible"}`}
            >
              {metric ?? "—"}
            </span>
          </div>
          <p className="mt-3 line-clamp-3 text-[14px] leading-relaxed text-text-muted">
            {project.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border-2 border-dark/10 px-2.5 py-0.5 font-mono text-[11px] font-500 text-dark/70"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  );

  const link = "link" in project ? (project.link as string) : "";

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.title}
        className="block h-full"
      >
        {inner}
      </a>
    );
  }

  return inner;
}

export default function Projects() {
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const handleCollapse = () => {
    setExpanded(false);
    // Scroll back to section top
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full overflow-hidden bg-section-projects px-8 py-20 lg:px-16 lg:py-28"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute -left-12 top-20 h-36 w-36 rounded-full bg-dark/5 lg:h-56 lg:w-56" />
      <div className="pointer-events-none absolute -right-8 bottom-16 h-28 w-28 border-[4px] border-dark/8 rotate-12 lg:h-44 lg:w-44" />

      <div className="relative mx-auto max-w-[1400px]">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-8 lg:mb-12"
        >
          <h2 className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-always-dark px-5 py-2 font-heading text-xs font-700 tracking-wider text-lavender uppercase">
            Projects
          </h2>
        </motion.div>

        {/* Featured project grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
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
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        {/* Expandable other projects — 2x2 grid, width-matched to the
            featured cards so the four items fill their rows evenly */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="other-projects"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="mt-8 grid gap-8 sm:grid-cols-2 lg:mx-auto lg:mt-10 lg:max-w-[920px] lg:gap-10"
            >
              {projectData.other.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: 0.08 * i,
                    duration: 0.45,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex justify-center lg:mt-14"
        >
          <button
            onClick={expanded ? handleCollapse : () => setExpanded(true)}
            className="brutal-btn rounded-xl bg-bg px-8 py-4 font-heading text-sm font-700 text-dark"
          >
            {expanded ? "Show less" : "More projects"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

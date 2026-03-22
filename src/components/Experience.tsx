"use client";

import { motion } from "framer-motion";
import experiences from "@/data/experience.json";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full overflow-hidden bg-section-experience py-32 lg:py-44"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute -right-16 top-16 h-48 w-48 rounded-full border-[4px] border-dark/10 lg:h-72 lg:w-72" />
      <div className="pointer-events-none absolute -left-8 bottom-24 h-24 w-24 rotate-45 bg-dark/5 lg:h-40 lg:w-40" />

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-20"
        >
          <span className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-always-dark px-5 py-2 font-heading text-xs font-700 tracking-wider text-mint uppercase">
            Experience
          </span>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: 0.15 * i,
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="brutal-card rounded-2xl bg-bg p-8 lg:p-12"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-4">
                    <h3 className="font-heading text-3xl font-800 text-dark lg:text-4xl">
                      {exp.company}
                    </h3>
                    {exp.badge && (
                      <span className="tag-tilt-alt rounded-md border-2 border-always-dark bg-sunbeam px-3 py-1 font-mono text-xs font-500 text-always-dark">
                        {exp.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 font-heading text-lg font-600 text-dark/70">
                    {exp.role}
                  </p>
                  <p className="mt-1 text-base text-text-muted italic">
                    {exp.subtitle}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end sm:text-right">
                  <span className="rounded-md bg-dark/5 px-4 py-1.5 font-mono text-sm font-500 text-dark">
                    {exp.period}
                  </span>
                  <span className="text-sm text-text-muted">{exp.location}</span>
                </div>
              </div>

              <ul className="mt-8 space-y-4">
                {exp.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-4">
                    <span className="mt-[10px] h-2.5 w-2.5 shrink-0 rounded-full bg-coral" />
                    <span className="text-base leading-relaxed text-dark/80 lg:text-[17px]">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border-2 border-dark/15 bg-mint/20 px-4 py-1.5 font-mono text-xs font-500 text-dark"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

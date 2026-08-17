"use client";

import { motion } from "framer-motion";
import experiences from "@/content/experience.json";

const ACCENT_COLORS = ["bg-coral", "bg-lavender", "bg-sky", "bg-sunbeam"];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full overflow-hidden bg-section-experience px-8 py-20 lg:px-16 lg:py-28"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute -right-16 top-16 h-48 w-48 rounded-full border-[4px] border-dark/10 lg:h-72 lg:w-72" />
      <div className="pointer-events-none absolute -left-8 bottom-24 h-24 w-24 rotate-45 bg-dark/5 lg:h-40 lg:w-40" />

      <div className="relative mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-8 lg:mb-12"
        >
          <h2 className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-always-dark px-5 py-2 font-heading text-xs font-700 tracking-wider text-mint uppercase">
            Experience
          </h2>
        </motion.div>

        <div className="space-y-6">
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
              whileHover={{ y: -6, scale: 1.01 }}
              style={{ cursor: "default" }}
            >
              <div className="group relative overflow-hidden rounded-2xl border-[2.5px] border-dark bg-bg shadow-brutal transition-shadow duration-300 hover:shadow-brutal-hover">
                {/* Left accent bar */}
                <div
                  className={`absolute left-0 top-0 h-full w-1.5 ${ACCENT_COLORS[i % ACCENT_COLORS.length]} transition-all duration-300 group-hover:w-2.5`}
                />

                <div className="p-6 pl-8 lg:p-8 lg:pl-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-heading text-2xl font-800 text-dark lg:text-3xl">
                        {exp.company}
                      </h3>
                      {exp.badge && (
                        <span className="rounded-md border-2 border-always-dark bg-sunbeam px-3 py-1 font-mono text-xs font-500 text-always-dark">
                          {exp.badge}
                        </span>
                      )}
                    </div>
                    {(exp.descriptor || exp.location) && (
                      <p className="mt-1.5 max-w-[70ch] text-sm text-text-muted lg:text-[15px]">
                        {exp.descriptor}
                        {exp.descriptor && exp.location && (
                          <span aria-hidden="true" className="mx-2 text-dark/25">
                            /
                          </span>
                        )}
                        {exp.location}
                      </p>
                    )}
                  </div>

                  {/* Role progression within the company */}
                  <div className="mt-6 space-y-6">
                    {exp.roles.map((role, r) => (
                      <div
                        key={role.id}
                        className={
                          r > 0 ? "border-t-2 border-dark/8 pt-6" : undefined
                        }
                      >
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <h4 className="font-heading text-base font-600 text-dark/70 lg:text-lg">
                            {role.title}
                          </h4>
                          <span className="w-fit rounded-md bg-dark/5 px-3 py-1 font-mono text-sm font-500 text-dark">
                            {role.period}
                          </span>
                        </div>

                        <ul className="mt-4 max-w-[70ch] space-y-3">
                          {role.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-3"
                            >
                              <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-coral transition-transform duration-300 group-hover:scale-125" />
                              <span className="text-[15px] leading-relaxed text-dark/80">
                                {highlight}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border-2 border-dark/15 bg-mint/20 px-3 py-1 font-mono text-xs font-500 text-dark transition-colors duration-300 group-hover:border-dark/25 group-hover:bg-mint/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

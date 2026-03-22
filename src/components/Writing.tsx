"use client";

import { motion } from "framer-motion";

const ARTICLES = [
  {
    title: "Domain-Driven Design in Practice: Lessons from Scaling a B2B Platform",
    description: "How we structured a codebase serving 30K+ daily users using bounded contexts, aggregates, and event-driven architecture.",
    tag: "Architecture",
    date: "2024",
    color: "bg-mint",
  },
  {
    title: "SoK: A Tale of Reduction, Security, and Correctness",
    description: "Published at ESORICS 2023. Co-authored with SRI International, Georgia Tech, Stony Brook & U. of Arizona — evaluating C/C++ software debloating tools.",
    tag: "Research",
    date: "2023",
    color: "bg-lavender",
    link: "#",
  },
  {
    title: "Optimizing Delivery Routes at Scale: GPS Tracking & Zone-Based Routing",
    description: "Engineering GPS tracking and route optimization that achieved 23% fuel savings across a fleet serving 100K+ stores.",
    tag: "Engineering",
    date: "2024",
    color: "bg-sunbeam",
  },
];

export default function Writing() {
  return (
    <section
      id="writing"
      className="relative w-full bg-bg px-6 py-28 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="tag-tilt inline-block rounded-lg border-2 border-dark bg-coral px-4 py-1.5 font-heading text-xs font-700 tracking-wider text-dark uppercase">
            Writing & Research
          </span>
        </motion.div>

        <div className="space-y-6">
          {ARTICLES.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.12 * i, duration: 0.5 }}
              className="brutal-card group flex flex-col gap-4 rounded-2xl bg-bg p-6 sm:flex-row sm:items-start sm:gap-8 lg:p-8"
            >
              {/* Date + tag column */}
              <div className="flex shrink-0 items-center gap-3 sm:w-40 sm:flex-col sm:items-start sm:gap-2">
                <span className="font-mono text-sm font-500 text-text-light">
                  {article.date}
                </span>
                <span
                  className={`rounded-md border-2 border-dark px-2.5 py-0.5 font-mono text-[10px] font-500 tracking-wider text-dark uppercase ${article.color}`}
                >
                  {article.tag}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-heading text-xl font-700 leading-snug text-dark transition-colors group-hover:text-coral-deep lg:text-2xl">
                  {article.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-text-muted">
                  {article.description}
                </p>
              </div>

              {/* Arrow */}
              <div className="hidden shrink-0 sm:block">
                <svg
                  className="h-5 w-5 text-dark/20 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-dark"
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
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

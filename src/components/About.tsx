"use client";

import { motion } from "framer-motion";
import profile from "@/data/profile.json";

function renderBoldText(text: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-600 text-dark">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-section-about py-24 lg:py-32"
    >
      {/* Decorative background shapes */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-mint/10 lg:h-96 lg:w-96" />
      <div className="pointer-events-none absolute -left-10 bottom-20 h-32 w-32 rotate-12 bg-sunbeam/10 lg:h-48 lg:w-48" />

      <div className="relative mx-auto max-w-5xl px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 lg:mb-14"
        >
          <span className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-sunbeam px-5 py-2 font-heading text-xs font-700 tracking-wider text-always-dark uppercase">
            About Me
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          {profile.about.map((paragraph, index) => (
            <p
              key={index}
              className={`text-lg leading-[1.8] text-text-muted lg:text-xl lg:leading-[1.8]${index > 0 ? " mt-6" : ""}`}
            >
              {renderBoldText(paragraph)}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

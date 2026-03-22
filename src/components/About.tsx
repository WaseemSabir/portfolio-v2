"use client";

import { motion } from "framer-motion";

const SKILLS = {
  Languages: ["Python", "TypeScript", "Kotlin", "Go", "SQL", "C/C++"],
  Frameworks: [
    "React",
    "Django",
    "Android Native",
    "Angular",
    "FastAPI",
    "Node.js",
  ],
  Infrastructure: ["Docker", "Kubernetes", "GCP", "AWS", "Redis", "Terraform"],
};

const SKILL_COLORS = [
  "hover:bg-mint/25 hover:border-mint-deep",
  "hover:bg-coral/20 hover:border-coral-deep",
  "hover:bg-lavender/25 hover:border-lavender-deep",
  "hover:bg-sunbeam/25 hover:border-sunbeam-deep",
  "hover:bg-sky/20 hover:border-sky-deep",
  "hover:bg-mint/25 hover:border-mint-deep",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-section-about py-32 lg:py-44"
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
          className="mb-20"
        >
          <span className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-sunbeam px-5 py-2 font-heading text-xs font-700 tracking-wider text-always-dark uppercase">
            About Me
          </span>
        </motion.div>

        <div className="grid gap-20 lg:grid-cols-2">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl leading-tight font-800 text-dark sm:text-5xl lg:text-6xl">
              Engineer who cares about{" "}
              <span className="relative inline-block">
                <span className="relative z-10">the craft</span>
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute bottom-1 left-0 z-0 h-[30%] bg-mint/50"
                />
              </span>
            </h2>
            <p className="mt-10 text-lg leading-[1.8] text-text-muted lg:text-xl lg:leading-[1.8]">
              I studied Computer Science at{" "}
              <strong className="font-600 text-dark">LUMS </strong> and have
              been building software professionally since 2021. I&apos;m drawn
              to the intersection of clean architecture, developer experience,
              and products that genuinely solve problems.
            </p>
            <p className="mt-6 text-lg leading-[1.8] text-text-muted lg:text-xl lg:leading-[1.8]">
              Currently at <strong className="font-600 text-dark">Tajir</strong>
              , I architect backend systems using Domain-Driven Design, ship
              native Android experiences, and lead teams — all while maintaining
              a test-driven approach to development.
            </p>
            <p className="mt-6 text-lg leading-[1.8] text-text-muted lg:text-xl lg:leading-[1.8]">
              I also contribute to open source (PandasAI, ng-select) and have
              published security research at{" "}
              <strong className="font-600 text-dark">ESORICS 2023</strong>.
            </p>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="brutal-card rounded-2xl bg-bg p-8 lg:p-10"
          >
            <h3 className="mb-8 font-heading text-2xl font-700 text-dark">
              Technical Stack
            </h3>
            <div className="space-y-8">
              {Object.entries(SKILLS).map(([category, items]) => (
                <div key={category}>
                  <span className="font-mono text-xs font-500 tracking-wider text-text-light uppercase">
                    {category}
                  </span>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {items.map((skill, i) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.08, y: -2 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 17,
                        }}
                        className={`cursor-default rounded-lg border-2 border-dark/12 bg-bg px-4 py-2 font-mono text-sm font-400 text-dark transition-colors duration-200 ${SKILL_COLORS[i % SKILL_COLORS.length]}`}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "30K+", label: "Daily Active Users", accent: "bg-mint/15" },
  { value: "10K+", label: "Orders Processed Daily", accent: "bg-coral/15" },
  { value: "42%", label: "Revenue Growth Driven", accent: "bg-lavender/15" },
  { value: "31%", label: "Cost Reduction", accent: "bg-sunbeam/15" },
];

const SKILLS = {
  Languages: ["Python", "TypeScript", "Kotlin", "Go", "SQL", "C/C++"],
  Frameworks: ["React", "Django", "Android Native", "Angular", "FastAPI", "Node.js"],
  Infrastructure: ["Docker", "Kubernetes", "GCP", "AWS", "Redis", "Terraform"],
};

export default function About() {
  return (
    <section id="about" className="relative w-full overflow-hidden bg-section-about px-6 py-28 lg:px-12 lg:py-36">
      {/* Decorative background shapes */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-mint/10 lg:h-96 lg:w-96" />
      <div className="pointer-events-none absolute -left-10 bottom-20 h-32 w-32 rotate-12 bg-sunbeam/10 lg:h-48 lg:w-48" />

      <div className="relative mx-auto max-w-[1400px]">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="tag-tilt inline-block rounded-lg border-2 border-dark bg-sunbeam px-4 py-1.5 font-heading text-xs font-700 tracking-wider text-dark uppercase">
            About Me
          </span>
        </motion.div>

        <div className="grid gap-16 lg:grid-cols-2">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl leading-tight font-800 text-dark sm:text-4xl lg:text-5xl">
              Engineer who cares about{" "}
              <span className="relative inline-block">
                <span className="relative z-10">the craft</span>
                <span className="absolute bottom-0 left-0 z-0 h-[30%] w-full bg-mint/50" />
              </span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-text-muted">
              I studied Computer Science at{" "}
              <strong className="font-600 text-dark">LUMS</strong> and have been
              building software professionally since 2021. I&apos;m drawn to the
              intersection of clean architecture, developer experience, and
              products that genuinely solve problems.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              Currently at <strong className="font-600 text-dark">Tajir</strong>,
              I architect backend systems using Domain-Driven Design, ship native
              Android experiences, and lead teams — all while maintaining a
              test-driven approach to development.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              I also contribute to open source (PandasAI, ng-select) and have
              published security research at{" "}
              <strong className="font-600 text-dark">ESORICS 2023</strong>.
            </p>
          </motion.div>

          {/* Stats + Skills */}
          <div className="space-y-10">
            {/* Stats grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid grid-cols-2 gap-4"
            >
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                  className={`brutal-card rounded-xl ${stat.accent} p-5`}
                >
                  <div className="font-heading text-3xl font-800 text-dark lg:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-text-muted">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="brutal-card rounded-xl bg-bg p-6"
            >
              <h3 className="mb-4 font-heading text-lg font-700 text-dark">
                Technical Stack
              </h3>
              <div className="space-y-4">
                {Object.entries(SKILLS).map(([category, items]) => (
                  <div key={category}>
                    <span className="font-mono text-xs font-500 tracking-wider text-text-light uppercase">
                      {category}
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border-2 border-dark/10 bg-bg px-3 py-1 font-mono text-xs font-400 text-dark transition-all duration-200 hover:border-dark hover:bg-mint/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

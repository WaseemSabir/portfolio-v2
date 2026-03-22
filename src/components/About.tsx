"use client";

import { motion } from "framer-motion";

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
          <p className="text-lg leading-[1.8] text-text-muted lg:text-xl lg:leading-[1.8]">
            I studied Computer Science at{" "}
            <strong className="font-600 text-dark">LUMS</strong> and have been
            shipping software since 2021 — backend services, native Android
            apps, cloud infrastructure, and everything in between. I think about
            systems end-to-end: from how the domain is modeled to how it runs in
            production. My tools of choice are Python, TypeScript, Go, and
            Kotlin, and what I care about most is getting the foundations right
            — clean APIs, thoughtful abstractions, and code that&apos;s easy to
            change.
          </p>

          <p className="mt-6 text-lg leading-[1.8] text-text-muted lg:text-xl lg:leading-[1.8]">
            Beyond the day job, I contribute to open source — notably{" "}
            <strong className="font-600 text-dark">PandasAI</strong> and{" "}
            <strong className="font-600 text-dark">ng-select</strong> — and
            have published security research at{" "}
            <strong className="font-600 text-dark">ESORICS 2023</strong>. I
            like working across boundaries, whether that&apos;s
            backend-to-mobile, code-to-infrastructure, or
            industry-to-academia.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

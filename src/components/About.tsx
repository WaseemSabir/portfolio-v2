"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import profile from "@/content/profile.json";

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
      className="relative w-full overflow-hidden bg-section-about px-8 py-16 lg:px-16 lg:py-24"
    >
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
          className="mb-6 lg:mb-10"
        >
          <span className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-sunbeam px-5 py-2 font-heading text-xs font-700 tracking-wider text-always-dark uppercase">
            About Me
          </span>
        </motion.div>

        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl lg:flex-1"
          >
            {profile.about.map((paragraph, index) => (
              <p
                key={index}
                className={`text-lg leading-[1.85] text-text-muted lg:text-xl lg:leading-[1.85]${index > 0 ? " mt-5" : ""}`}
              >
                {renderBoldText(paragraph)}
              </p>
            ))}
          </motion.div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto flex-shrink-0 lg:mx-0"
          >
            <div className="group relative rotate-2 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-x-[3px] hover:-translate-y-[3px]">
              {/* Brutal card frame */}
              <div className="relative overflow-hidden rounded-lg border-[2.5px] border-dark shadow-[var(--shadow-brutal)] transition-shadow duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:shadow-[var(--shadow-brutal-hover)]">
                {/* The image */}
                <div className="relative h-[340px] w-[272px] lg:h-[400px] lg:w-[320px]">
                  <Image
                    src={profile.image.src}
                    alt={profile.image.alt}
                    fill
                    className="object-cover object-top"
                    sizes="320px"
                    priority={false}
                  />
                  {/* Warm duotone overlay — fades out on hover */}
                  <div className="pointer-events-none absolute inset-0 bg-sunbeam/40 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
                  {/* Mild desaturation that reveals full color on hover */}
                  <div className="pointer-events-none absolute inset-0 backdrop-saturate-50 transition-[backdrop-filter] duration-500 group-hover:backdrop-saturate-100" />
                </div>
              </div>

              {/* Fun corner label */}
              <div className="absolute -bottom-3 -right-3 rounded-md border-2 border-always-dark bg-coral px-3 py-1 font-mono text-[11px] font-500 text-always-dark shadow-[var(--shadow-brutal-sm)]">
                that&apos;s me :)
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

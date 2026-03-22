"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { label: "GitHub", href: "https://github.com/waseemsabir" },
  { label: "LinkedIn", href: "https://linkedin.com/in/waseemsabir01" },
];

const EMAIL = "waseemsabir99@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-section-contact px-6 py-28 lg:px-12 lg:py-36"
    >
      {/* Decorative shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-10 -right-10 h-32 w-32 border-[3px] border-dark/10 lg:h-48 lg:w-48"
        />
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 h-16 w-16 rounded-full bg-coral/20 lg:h-24 lg:w-24"
        />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <span className="tag-tilt inline-block rounded-lg border-2 border-dark bg-dark px-4 py-1.5 font-heading text-xs font-700 tracking-wider text-sunbeam uppercase">
              Get in Touch
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl leading-tight font-800 text-dark sm:text-5xl lg:text-6xl"
          >
            Let&apos;s build
            <br />
            something{" "}
            <span className="relative inline-block">
              <span className="relative z-10">great</span>
              <span className="absolute bottom-0 left-0 z-0 h-[30%] w-full bg-coral/50" />
            </span>{" "}
            together.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-6 text-lg leading-relaxed text-dark/60"
          >
            Whether it&apos;s an interesting role, a side project, or just
            a conversation about software architecture — I&apos;m always game.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={handleCopy}
              className="brutal-btn flex items-center gap-2.5 rounded-lg bg-dark px-6 py-3 font-heading text-sm font-700 text-bg"
            >
              {copied ? (
                <>
                  <svg className="h-4 w-4 text-mint" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  {EMAIL}
                </>
              )}
            </button>

            <a
              href="/Waseem_Sabir_Senior_Full_Stack_Software_Engineer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn rounded-lg bg-bg px-6 py-3 font-heading text-sm font-700 text-dark"
            >
              Resume ↗
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="mt-8 flex items-center gap-6"
          >
            {LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-fancy font-heading text-base font-600 text-dark"
              >
                {label}
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

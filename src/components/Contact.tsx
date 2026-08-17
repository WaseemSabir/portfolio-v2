"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import profile from "@/content/profile.json";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-section-contact px-8 py-20 lg:px-16 lg:py-28"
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
          className="absolute right-16 bottom-12 h-16 w-16 rounded-full bg-coral/20 lg:right-24 lg:bottom-16 lg:h-24 lg:w-24"
        />
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="max-w-3xl lg:flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="mb-8 lg:mb-12"
            >
              <h2 className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-always-dark px-5 py-2 font-heading text-xs font-700 tracking-wider text-sunbeam uppercase">
                Get in Touch
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="font-heading text-4xl leading-tight font-800 text-dark sm:text-5xl lg:text-7xl"
            >
              Let&apos;s build
              <br />
              something{" "}
              <span className="relative inline-block">
                <span className="relative z-10">great</span>
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute bottom-[0.08em] left-0 z-0 h-[18%] bg-coral/30"
                />
              </span>{" "}
              together.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-6 text-lg leading-relaxed text-dark/60 lg:text-xl"
            >
              I&apos;m always looking for the next hard problem to solve. If
              you&apos;re building something ambitious or just want to nerd out
              about systems design, I&apos;d love to hear from you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <button
                onClick={handleCopy}
                className="brutal-btn flex items-center gap-3 rounded-xl bg-dark px-8 py-4 font-heading text-base font-700 text-bg"
              >
                {copied ? (
                  <>
                    <svg className="h-5 w-5 text-mint" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    {profile.email}
                  </>
                )}
              </button>

              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn rounded-xl bg-bg px-8 py-4 font-heading text-base font-700 text-dark"
              >
                Resume ↗
              </a>
            </motion.div>
          </div>

          {/* Profile links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:w-[300px] lg:flex-shrink-0 lg:pt-3"
          >
            <p className="font-mono text-xs font-500 tracking-wider text-dark/70 uppercase">
              Find me elsewhere
            </p>
            <div className="mt-5 flex flex-wrap gap-4 lg:flex-col lg:gap-4">
              {profile.links.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn flex items-center justify-between gap-6 rounded-xl bg-bg px-6 py-3.5 font-heading text-sm font-700 text-dark"
                >
                  {label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

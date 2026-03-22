"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import articles from "@/data/articles.json";

const DOT_COLORS: Record<string, string> = {
  mint: "bg-mint",
  lavender: "bg-lavender",
  sunbeam: "bg-sunbeam",
  coral: "bg-coral",
  sky: "bg-sky",
};

const TAG_COLORS: Record<string, string> = {
  mint: "bg-mint/20 text-mint-deep",
  lavender: "bg-lavender/20 text-lavender-deep",
  sunbeam: "bg-sunbeam/30 text-sunbeam-deep",
  coral: "bg-coral/20 text-coral-deep",
  sky: "bg-sky/20 text-sky-deep",
};

/* Stagger cards vertically for a scattered, playful feel */
const Y_OFFSETS = [0, 48, 14];

export default function Writing() {
  const carousel = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [constraint, setConstraint] = useState(0);

  useEffect(() => {
    const update = () => {
      if (carousel.current && inner.current) {
        setConstraint(
          Math.max(0, inner.current.scrollWidth - carousel.current.offsetWidth)
        );
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section
      id="writing"
      className="relative w-full overflow-hidden bg-section-writing px-8 py-32 lg:px-16 lg:py-44"
    >
      {/* Header */}
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-coral px-5 py-2 font-heading text-xs font-700 tracking-wider text-always-dark uppercase">
            Writing & Research
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading text-5xl leading-[1.05] font-800 text-dark lg:text-7xl"
        >
          Writing.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 flex items-center gap-3 font-mono text-sm text-text-light"
        >
          <span className="inline-block h-px w-8 bg-text-light/40" />
          drag to explore
          <span className="inline-block h-px w-8 bg-text-light/40" />
        </motion.p>
      </div>

      {/* Draggable carousel */}
      <div
        ref={carousel}
        className="mt-16 cursor-grab active:cursor-grabbing lg:mt-20"
      >
        <motion.div
          ref={inner}
          drag="x"
          dragConstraints={{ right: 0, left: -constraint }}
          dragElastic={0.08}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
          className="flex items-start gap-8 px-8 lg:gap-10 lg:px-16"
        >
          {articles.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: 0.15 * i,
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{ marginTop: Y_OFFSETS[i % Y_OFFSETS.length] }}
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex aspect-square w-[320px] shrink-0 select-none flex-col overflow-hidden rounded-2xl border-[2.5px] border-dark bg-bg shadow-brutal transition-shadow duration-200 hover:shadow-brutal-hover sm:w-[380px] lg:w-[440px]"
              >
                {/* Browser bar with dots */}
                <div className="flex items-center gap-2.5 border-b-[2px] border-dark/10 px-6 py-4">
                  <span
                    className={`h-3.5 w-3.5 rounded-full ${DOT_COLORS[article.color] || "bg-mint"}`}
                  />
                  <span
                    className={`h-3.5 w-3.5 rounded-full ${DOT_COLORS[article.color] || "bg-mint"}`}
                  />
                  <span
                    className={`h-3.5 w-3.5 rounded-full ${DOT_COLORS[article.color] || "bg-mint"}`}
                  />

                  <span
                    className={`ml-auto rounded-full px-3 py-0.5 font-mono text-[10px] font-500 tracking-wider uppercase ${TAG_COLORS[article.color] || "bg-mint/20 text-mint-deep"}`}
                  >
                    {article.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h3 className="font-heading text-xl leading-snug font-800 text-dark sm:text-2xl lg:text-[1.6rem] lg:leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-text-muted">
                      {article.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <span className="font-mono text-sm font-500 text-text-light">
                      {article.date}
                    </span>
                    <a
                      href={article.link}
                      className="link-fancy font-heading text-sm font-700 text-dark"
                    >
                      Read post &rarr;
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mx-auto mt-16 max-w-[1400px] px-8 lg:px-16"
      >
        <a
          href="/writing"
          className="brutal-btn inline-block rounded-xl bg-bg px-8 py-4 font-heading text-sm font-700 text-dark"
        >
          visit my blog...
        </a>
      </motion.div>
    </section>
  );
}

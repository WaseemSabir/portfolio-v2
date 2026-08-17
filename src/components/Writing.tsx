"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { TAG_COLORS, TRAFFIC_LIGHTS } from "@/lib/colors";
import type { PostMeta } from "@/lib/writing";

function useIsLg() {
  const [isLg, setIsLg] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    setIsLg(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsLg(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);
  return isLg;
}

const CARD_TRANSFORMS = [
  { rotate: -2, y: 0 },
  { rotate: 1.5, y: 32 },
  { rotate: -1, y: 12 },
];

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function Writing({ posts }: { posts: PostMeta[] }) {
  const isLg = useIsLg();
  return (
    <section
      id="writing"
      className="relative w-full overflow-hidden bg-section-writing px-8 py-20 lg:px-16 lg:py-28"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute -right-10 top-20 h-40 w-40 rounded-full border-[4px] border-dark/8 lg:h-64 lg:w-64" />
      <div className="pointer-events-none absolute -left-6 bottom-28 h-28 w-28 rotate-45 bg-dark/5 lg:h-44 lg:w-44" />

      <div className="mx-auto max-w-[1400px]">
        {/* Section tag */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-8 lg:mb-12"
        >
          <h2 className="tag-tilt inline-block rounded-lg border-2 border-always-dark bg-always-dark px-5 py-2 font-heading text-xs font-700 tracking-wider uppercase text-coral">
            Writing
          </h2>
        </motion.div>

        {/* Scattered card grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {posts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 50, rotate: 0 }}
              whileInView={{
                opacity: 1,
                y: isLg ? CARD_TRANSFORMS[i % CARD_TRANSFORMS.length].y : 0,
                rotate: isLg
                  ? CARD_TRANSFORMS[i % CARD_TRANSFORMS.length].rotate
                  : 0,
              }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                delay: 0.15 * i,
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <motion.div
                whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex h-full min-h-[22rem] w-full select-none flex-col rounded-2xl border-[2.5px] border-dark bg-bg shadow-brutal transition-shadow duration-200 hover:shadow-brutal-hover"
              >
                {/* Browser bar with dots */}
                <div className="flex items-center gap-2.5 rounded-t-2xl border-b-[2px] border-dark/10 px-6 py-4">
                  {TRAFFIC_LIGHTS.map((dot) => (
                    <span
                      key={dot}
                      className={`h-3.5 w-3.5 rounded-full ${dot}`}
                    />
                  ))}

                  <span
                    className={`ml-auto rounded-full px-3 py-0.5 font-mono text-[10px] font-500 tracking-wider uppercase ${TAG_COLORS[post.color] || TAG_COLORS.mint}`}
                  >
                    {post.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h3 className="font-heading text-xl leading-snug font-800 text-dark sm:text-2xl lg:text-[1.6rem] lg:leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-text-muted">
                      {post.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <div className="flex items-center gap-3 font-mono text-sm font-500 text-text-muted">
                      <span>{formatDate(post.date)}</span>
                      <span className="text-dark/20">/</span>
                      <span>{post.readingTime} min read</span>
                    </div>
                    <Link
                      href={`/writing/${post.slug}`}
                      className="link-fancy font-heading text-sm font-700 text-dark"
                    >
                      Read post &rarr;
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 flex justify-center lg:mt-14"
        >
          <Link
            href="/writing"
            className="brutal-btn inline-block rounded-xl bg-bg px-8 py-4 font-heading text-sm font-700 text-dark"
          >
            Explore all posts
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

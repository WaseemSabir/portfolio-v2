"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useActiveSection } from "@/hooks/useActiveSection";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // Swap to the solid state exactly when the dark hero clears the header
    // (header height ≈ 64px), not before — otherwise the light navbar sits on
    // top of the still-visible hero.
    const handler = () => {
      const hero = document.getElementById("hero");
      setScrolled(
        hero
          ? hero.getBoundingClientRect().bottom <= 64
          : window.scrollY > window.innerHeight - 64
      );
    };
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler, { passive: true });
    handler();
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, []);

  // The header paints its solid (light) state once past the hero, and also
  // whenever the mobile menu is open — otherwise the dark close icon would be
  // invisible against the transparent header over the dark hero.
  const solid = scrolled || mobileOpen;

  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b-[2.5px] ${
        solid
          ? "bg-bg backdrop-blur-md border-dark"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-end gap-4 px-8 py-3 lg:px-16 lg:py-4">
        {/* Desktop nav — right aligned, no logo */}
        <ul className="hidden items-center gap-0.5 md:flex">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <button
                  onClick={() => handleClick(id)}
                  className={`group relative px-3 py-1.5 font-heading text-[15px] font-600 transition-colors duration-300 ${
                    solid
                      ? "text-dark hover:text-dark"
                      : "text-always-light/70 hover:text-always-light"
                  }`}
                >
                  <span className="inline-flex items-center">
                    <span
                      className={`inline-block -translate-x-2 font-mono text-sm font-500 opacity-0 transition-all duration-250 ease-out group-hover:translate-x-0 group-hover:opacity-100 ${
                        solid ? "text-coral" : "text-mint"
                      }`}
                    >
                      [
                    </span>
                    <span className="px-0.5">{label}</span>
                    <span
                      className={`inline-block translate-x-2 font-mono text-sm font-500 opacity-0 transition-all duration-250 ease-out group-hover:translate-x-0 group-hover:opacity-100 ${
                        solid ? "text-coral" : "text-mint"
                      }`}
                    >
                      ]
                    </span>
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className={`absolute bottom-0 left-3 right-3 h-[3px] rounded-full ${
                        solid ? "bg-coral" : "bg-mint"
                      }`}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle scrolled={solid} />

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg transition-all duration-300 md:hidden ${
              solid
                ? "brutal-btn bg-bg border-dark"
                : "border-[2px] border-always-light/30 bg-always-light/10 hover:bg-always-light/20"
            }`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <motion.span
              animate={
                mobileOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }
              }
              className={`block h-[3px] w-6 rounded-full transition-colors duration-300 ${
                solid ? "bg-dark" : "bg-always-light"
              }`}
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className={`block h-[3px] w-6 rounded-full transition-colors duration-300 ${
                solid ? "bg-dark" : "bg-always-light"
              }`}
            />
            <motion.span
              animate={
                mobileOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }
              }
              className={`block h-[3px] w-6 rounded-full transition-colors duration-300 ${
                solid ? "bg-dark" : "bg-always-light"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t-[2.5px] border-dark bg-bg md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-6">
              {NAV_ITEMS.map(({ id, label }) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <button
                      onClick={() => handleClick(id)}
                      className={`w-full rounded-lg px-4 py-3 text-left font-heading text-lg font-600 transition-colors ${
                        isActive
                          ? "bg-coral/15 text-dark"
                          : "text-dark hover:bg-dark/5"
                      }`}
                    >
                      {isActive && (
                        <span className="mr-2 font-mono text-coral">[</span>
                      )}
                      {label}
                      {isActive && (
                        <span className="ml-2 font-mono text-coral">]</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

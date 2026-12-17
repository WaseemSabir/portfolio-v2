"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

function changeTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Private browsing may restrict storage. The current page still switches.
  }
}

export default function Navbar({ hasPosts }: { hasPosts: boolean }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="masthead"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Link
          className="mark"
          href="/"
          aria-label="Waseem Sabir home"
          onClick={() => setOpen(false)}
        >
          ws<span>.</span>
        </Link>
        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          ref={trigger}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" data-open={open} onClick={() => setOpen(false)}>
          <Link href="/#experience">Experience</Link>
          <Link href="/#projects">Projects</Link>
          {hasPosts && <Link href="/writing">Writing</Link>}
          <Link href="/#about">About</Link>
          <Link href="#contact">Contact</Link>
        </nav>
        <button
          className="theme-toggle"
          aria-label="Toggle light and dark theme"
          onClick={changeTheme}
        >
          <Moon className="moon" />
          <Sun className="sun" />
        </button>
      </div>
    </header>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
const links = [
  { label: "Home",       href: "home" },
  { label: "About",      href: "about" },
  { label: "Projects",   href: "projects" },
  { label: "Skills",     href: "skills" },
  { label: "Contact",    href: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].href);
        if (el && window.scrollY + 100 >= el.offsetTop) {
          setActive(links[i].href);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function goTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-[#0f1117]/90 backdrop-blur-md border-b border-gray-200 dark:border-white/5 shadow-sm dark:shadow-none"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-[60px]">
        <button onClick={() => goTo("home")} className="text-base font-bold text-gray-900 dark:text-white font-mono">
          Raghav<span className="accent">.</span>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => goTo(l.href)}
              className={`text-sm transition-colors duration-200 ${
                active === l.href
                  ? "text-blue-600 dark:text-blue-400 font-semibold border-b border-blue-600 dark:border-blue-400 pb-0.5"
                  : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="/RaghavResume.pdf" target="_blank" rel="noopener noreferrer" className="px-5 py-2 rounded text-sm font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-colors">
            Resume
          </a>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button className="text-gray-500 dark:text-slate-400" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="w-5 space-y-1">
              <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
              <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-px bg-current transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-white dark:bg-[#0f1117] border-b border-gray-200 dark:border-white/5"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <button key={l.href} onClick={() => goTo(l.href)}
                  className={`text-left text-sm ${active === l.href ? "text-blue-600 dark:text-blue-400 font-medium" : "text-gray-500 dark:text-slate-400"}`}>
                  {l.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

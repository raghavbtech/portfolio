"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const roles = ["Software Engineer", "AI / ML Developer", "Full Stack Developer", "Python Developer"];

function useTypewriter(words) {
  const [text, setText]           = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const speed   = deleting ? 40 : 80;
    const timer   = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIndex + 1));
        if (charIndex + 1 === current.length) setTimeout(() => setDeleting(true), 1200);
        else setCharIndex((c) => c + 1);
      } else {
        setText(current.slice(0, charIndex - 1));
        if (charIndex - 1 === 0) { setDeleting(false); setWordIndex((w) => (w + 1) % words.length); setCharIndex(0); }
        else setCharIndex((c) => c - 1);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [charIndex, deleting, wordIndex, words]);

  return text;
}

const stats = [
  { value: "10+", label: "Projects" },
  { value: "5+",  label: "ML Models" },
  { value: "15+", label: "Technologies" },
];

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center bg-white dark:bg-[#0f1117] pt-16">
      <div className="max-w-6xl mx-auto px-6 md:px-12 w-full">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
            className="text-gray-400 dark:text-slate-500 text-sm font-medium mb-4">
            Hello, my name is
          </motion.p>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 }}
            className="text-6xl md:text-7xl font-extrabold text-gray-900 dark:text-white leading-none tracking-tight mb-5">
            Raghav Chugh
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.16 }}
            className="text-xl text-gray-500 dark:text-slate-400 mb-2">
            I&apos;m a{" "}
            <span className="text-blue-600 dark:text-blue-400 font-semibold">
              {typed}<span className="animate-pulse ml-0.5">|</span>
            </span>
          </motion.p>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.22 }}
            className="text-gray-400 dark:text-slate-500 mt-4 leading-relaxed max-w-xl mx-auto">
            Building full-stack applications and machine learning systems that solve real problems.
          </motion.p>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center gap-4 mb-16">
          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-7 py-3 rounded-lg bg-blue-600 text-white font-semibold text-sm hover:bg-blue-500 transition-colors">
            View Projects
          </motion.button>
          <motion.a href="/RaghavResume.pdf" download="RaghavResume.pdf" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            className="px-7 py-3 rounded-lg border border-gray-300 dark:border-white/10 text-gray-600 dark:text-slate-300 text-sm font-semibold hover:border-blue-600 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Download CV
          </motion.a>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-center border-t border-b border-gray-100 dark:border-white/5 py-6">
          {stats.map((s, i) => (
            <div key={s.label} className="flex items-center">
              <div className="text-center px-10">
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{s.value}</p>
                <p className="text-xs text-gray-400 dark:text-slate-500 mt-1 font-medium">{s.label}</p>
              </div>
              {i < stats.length - 1 && <div className="w-px h-10 bg-gray-200 dark:bg-white/8" />}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

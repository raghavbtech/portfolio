"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const highlights = [
  { title: "Full Stack Development", desc: "Building end-to-end web apps with Django/Flask on the backend and React/Next.js on the front." },
  { title: "Machine Learning",       desc: "Training and deploying ML models using PyTorch, scikit-learn, and the standard data science stack." },
  { title: "AI Integration",         desc: "Connecting LLM APIs like OpenAI and Gemini into real product flows with proper context handling." },
  { title: "Clean Code",             desc: "Writing maintainable, readable code with good architecture — not just code that runs." },
];

export default function About() {
  const ref     = useRef(null);
  const visible = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="bg-[#f8fafc] dark:bg-[#13151c]">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-16 items-start">

          <motion.div initial={{ opacity: 0, x: -24 }} animate={visible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.55, delay: 0.05 }}>
            <div className="section-label">
              <span className="text-gray-400 dark:text-slate-500 text-sm font-medium tracking-widest uppercase">About Me</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              I build things that <span className="text-blue-600 dark:text-blue-400">actually work</span>
            </h2>
            <div className="space-y-4 text-gray-500 dark:text-slate-400 leading-relaxed mb-8">
              <p>I&apos;m a B.Tech AI student who got into coding because I wanted to ship real products. That curiosity turned into a consistent habit of building full-stack applications and machine learning systems.</p>
              <p>My stack: Python on the backend (Django, Flask), React and Next.js on the front, and PyTorch / scikit-learn for ML work. I care about clean code and products that are genuinely useful.</p>
            </div>
            <div className="space-y-3 text-sm">
              {[
                { label: "Degree",   value: "B.Tech — Artificial Intelligence" },
                { label: "Location", value: "India" },
                { label: "Focus",    value: "AI / ML + Full Stack" },
                { label: "Status",   value: "Open to internships" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <span className="text-gray-400 dark:text-slate-600 w-20 flex-shrink-0">{item.label}</span>
                  <span className="text-gray-700 dark:text-slate-300 font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} animate={visible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.55, delay: 0.1 }}>
            <div className="section-label">
              <span className="text-gray-400 dark:text-slate-500 text-sm font-medium tracking-widest uppercase">What I Do</span>
            </div>
            <div className="grid grid-cols-1 gap-3 mt-2">
              {highlights.map((item, i) => (
                <motion.div key={item.title}
                  initial={{ opacity: 0, y: 16 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.15 + i * 0.09 }}
                  whileHover={{ x: 4 }}
                  className="flex gap-4 items-start p-4 rounded-xl border border-gray-200 dark:border-white/6 bg-white dark:bg-white/3 hover:border-blue-300 dark:hover:border-blue-500/30 hover:bg-blue-50/30 dark:hover:bg-white/5 transition-all duration-200">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 flex-shrink-0 mt-2" />
                  <div>
                    <p className="text-gray-900 dark:text-white font-semibold text-sm mb-1">{item.title}</p>
                    <p className="text-gray-500 dark:text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

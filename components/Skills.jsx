"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    label: "Frontend",
    skills: [
      { name: "React",      icon: "react" },
      { name: "Next.js",    icon: "nextjs",      invert: true },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind",   icon: "tailwindcss" },
      { name: "HTML5",      icon: "html5" },
      { name: "CSS3",       icon: "css3" },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Python",     icon: "python" },
      { name: "Django" },
      { name: "Flask",      icon: "flask",       invert: true },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Node.js",    icon: "nodejs" },
    ],
  },
  {
    label: "AI / ML",
    skills: [
      { name: "PyTorch",    icon: "pytorch" },
      { name: "TensorFlow", icon: "tensorflow" },
      { name: "NumPy",      icon: "numpy" },
      { name: "Pandas",     icon: "pandas" },
    ],
  },
  {
    label: "Tools",
    skills: [
      { name: "Git",        icon: "git" },
      { name: "Docker",     icon: "docker" },
      { name: "Linux",      icon: "linux" },
      { name: "VS Code",    icon: "vscode" },
      { name: "Postman",    icon: "postman" },
    ],
  },
];

export default function Skills() {
  const ref     = useRef(null);
  const visible = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="bg-white dark:bg-[#0f1117]">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45 }}>
          <div className="section-label">
            <span className="text-gray-400 dark:text-slate-500 text-sm font-medium tracking-widest uppercase">Skills</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 leading-tight">
            What I work <span className="text-blue-600 dark:text-blue-400">with</span>
          </h2>
        </motion.div>

        <div className="space-y-10">
          {categories.map((cat, ci) => (
            <motion.div key={cat.label}
              initial={{ opacity: 0, y: 20 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, delay: ci * 0.1 }}>
              <p className="text-xs font-semibold text-gray-400 dark:text-slate-600 uppercase tracking-widest mb-4">{cat.label}</p>
              <div className="flex flex-wrap gap-3">
                {cat.skills.map((skill, si) => (
                  <motion.div key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }} animate={visible ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.3, delay: ci * 0.08 + si * 0.05 }}
                    whileHover={{ y: -3 }}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-white/8 bg-white dark:bg-white/4 shadow-sm dark:shadow-none cursor-default transition-all duration-200 hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md dark:hover:bg-white/7">
                    {skill.icon && (
                      <img
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}/${skill.icon}-original.svg`}
                        alt={skill.name}
                        width={22}
                        height={22}
                        className={skill.invert ? "dark:invert" : ""}
                        onError={(e) => { e.target.src = `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}/${skill.icon}-plain.svg`; }}
                      />
                    )}
                    <span className="text-sm text-gray-700 dark:text-slate-300 font-medium">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
              {ci < categories.length - 1 && <div className="mt-8 border-t border-gray-100 dark:border-white/5" />}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

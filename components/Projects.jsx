"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    title: "Blood Donation",
    description: "Full-stack platform connecting blood donors with recipients. Real-time donor search by blood group and location, request management, and donor registration — built with Next.js and Supabase.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    github: "https://github.com/raghavbtech/Blood_Donation",
    demo: "https://blood-donation-ivory-two.vercel.app/",
  },
  {
    title: "AI Finance System",
    description: "Full-stack financial management app with AI-driven spending insights. Django REST backend, React frontend, OpenAI API for smart recommendations.",
    tech: ["Python", "Django", "React", "OpenAI API", "PostgreSQL"],
    github: "https://github.com/raghavbtech/ai-finance", demo: "https://ai-finance-three-ivory.vercel.app/",
  },
  {
    title: "CreditLens",
    description: "Credit risk assessment tool. Predicts loan default probability from applicant data using a trained classifier with SHAP explainability.",
    tech: ["Python", "Scikit-learn", "Flask", "SHAP", "Pandas"],
    github: "https://github.com/raghavbtech/creditlens-ml-app", demo: "https://creditlens.streamlit.app/",
  },
  {
    title: "Power Plant Output Prediction",
    description: "Regression model on environmental sensor data to predict power plant electrical output. Stacked ensemble hit 93% R² score.",
    tech: ["Python", "PyTorch", "NumPy", "Matplotlib"],
    github: "https://github.com/raghavbtech/PowerPlant-Prediction", demo: "https://powerplant-prediction.streamlit.app/",
  },
];

export default function Projects() {
  const ref     = useRef(null);
  const visible = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="bg-[#f8fafc] dark:bg-[#13151c]">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45 }}>
          <div className="section-label">
            <span className="text-gray-400 dark:text-slate-500 text-sm font-medium tracking-widest uppercase">Work</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 leading-tight">
            Things I&apos;ve <span className="text-blue-600 dark:text-blue-400">built</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.div key={project.title}
              initial={{ opacity: 0, y: 20 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ x: 4 }}
              className="flex gap-6 items-start p-6 rounded-xl border border-gray-200 dark:border-white/6 bg-white dark:bg-white/3 hover:border-blue-300 dark:hover:border-blue-500/25 hover:shadow-sm dark:hover:bg-white/5 transition-all duration-200 group">
              <span className="text-4xl font-black text-gray-100 dark:text-white/8 group-hover:text-blue-100 dark:group-hover:text-blue-500/15 transition-colors duration-200 select-none leading-none flex-shrink-0 pt-1 font-mono">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-gray-900 dark:text-white font-semibold text-lg">{project.title}</h3>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" title="GitHub"
                      className="text-gray-400 dark:text-slate-600 hover:text-gray-900 dark:hover:text-white transition-colors">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                    </a>
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" title="Live Demo"
                        className="text-gray-400 dark:text-slate-600 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-gray-500 dark:text-slate-500 text-sm leading-relaxed mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 px-2 py-0.5 rounded font-medium">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

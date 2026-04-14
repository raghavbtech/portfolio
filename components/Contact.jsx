"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const socials = [
  {
    label: "GitHub", handle: "@raghavbtech", href: "https://github.com/raghavbtech",
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>,
  },
  {
    label: "LinkedIn", handle: "Raghav Chugh", href: "https://www.linkedin.com/in/raghavchughai/",
    icon: <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>,
  },
  {
    label: "Email", handle: "raghav.cseai@gmail.com", href: "mailto:raghav.cseai@gmail.com",
    icon: <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
  },
];

export default function Contact() {
  const ref     = useRef(null);
  const visible = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" ref={ref} className="bg-white dark:bg-[#0f1117]">
      <div className="section-container">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45 }}>
          <div className="section-label">
            <span className="text-gray-400 dark:text-slate-500 text-sm font-medium tracking-widest uppercase">Contact</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
            Let&apos;s work <span className="text-blue-600 dark:text-blue-400">together</span>
          </h2>
          <p className="text-gray-400 dark:text-slate-500 mb-12 max-w-lg">
            Open to internships, freelance work, and interesting projects. Reach out and let&apos;s talk.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={visible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-2 flex flex-col gap-3">
            {socials.map((s, i) => (
              <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, x: -16 }} animate={visible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-white/6 bg-white dark:bg-white/3 hover:border-blue-300 dark:hover:border-blue-500/30 hover:shadow-sm dark:hover:bg-white/5 transition-all duration-200 group">
                <span className="text-gray-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{s.icon}</span>
                <div>
                  <p className="text-gray-900 dark:text-white font-semibold text-sm">{s.label}</p>
                  <p className="text-gray-400 dark:text-slate-600 text-xs">{s.handle}</p>
                </div>
                <svg className="ml-auto text-gray-300 dark:text-slate-700 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.a>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={visible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.15 }}
            className="md:col-span-3">
            {sent ? (
              <div className="border border-gray-200 dark:border-white/6 rounded-xl p-12 text-center flex flex-col items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-50 dark:bg-green-500/10 border border-green-300 dark:border-green-500/30 flex items-center justify-center text-green-500 dark:text-green-400">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <p className="text-gray-900 dark:text-white font-semibold">Message sent!</p>
                <p className="text-gray-400 dark:text-slate-500 text-sm">I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" required placeholder="Full Name"
                    className="px-4 py-3 rounded-lg border border-gray-200 dark:border-white/8 bg-white dark:bg-white/4 text-gray-900 dark:text-white text-sm placeholder-gray-400 dark:placeholder-slate-600 outline-none focus:border-blue-400 dark:focus:border-blue-500/50 transition-colors" />
                  <input type="email" required placeholder="Email"
                    className="px-4 py-3 rounded-lg border border-gray-200 dark:border-white/8 bg-white dark:bg-white/4 text-gray-900 dark:text-white text-sm placeholder-gray-400 dark:placeholder-slate-600 outline-none focus:border-blue-400 dark:focus:border-blue-500/50 transition-colors" />
                </div>
                <input type="text" placeholder="Subject"
                  className="px-4 py-3 rounded-lg border border-gray-200 dark:border-white/8 bg-white dark:bg-white/4 text-gray-900 dark:text-white text-sm placeholder-gray-400 dark:placeholder-slate-600 outline-none focus:border-blue-400 dark:focus:border-blue-500/50 transition-colors" />
                <textarea required rows={5} placeholder="Your message..."
                  className="px-4 py-3 rounded-lg border border-gray-200 dark:border-white/8 bg-white dark:bg-white/4 text-gray-900 dark:text-white text-sm placeholder-gray-400 dark:placeholder-slate-600 outline-none focus:border-blue-400 dark:focus:border-blue-500/50 transition-colors resize-none" />
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} type="submit"
                  className="py-3 rounded-lg bg-blue-600 text-white font-semibold text-sm hover:bg-blue-500 transition-colors">
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>

        <p className="text-center text-gray-300 dark:text-slate-700 text-xs font-mono mt-20">
          Designed & built by Raghav Chugh — 2026
        </p>
      </div>
    </section>
  );
}

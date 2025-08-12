import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const container = {
  hidden: { opacity: 0, y: -24 },
  visible: (r) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: r ? 0 : 0.7,
      ease: [0.16, 1, 0.3, 1],
      when: 'beforeChildren',
      staggerChildren: r ? 0 : 0.15
    }
  })
};

const child = {
  hidden: { opacity: 0, y: 28 },
  visible: (r) => ({
    opacity: 1,
    y: 0,
    transition: { duration: r ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }
  })
};

export default function HeroMarketing() {
  const reduce = useReducedMotion();

  return (
    <header
      id="hero"
      // Reduced bottom padding: was py-28
      // Tighten further by changing pb-16 to pb-12 or pb-10 if desired.
      className="relative flex min-h-[78vh] items-center overflow-hidden px-6 pt-28 pb-16 md:px-10 md:pt-32 md:pb-20 lg:px-16"
      aria-label="Digital Marketing Hero"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 -z-40 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: 'url(/logo.png)' }}
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 -z-30 bg-gradient-to-b from-slate-950/90 via-slate-900/70 to-slate-950/90"
        aria-hidden="true"
      />

      {/* Accent blobs */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute right-1/4 top-1/3 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="absolute left-1/3 bottom-1/4 h-96 w-96 rounded-full bg-amber-300/10 blur-3xl" />
      </div>

      {/* Extra dark overlay */}
      <div className="absolute inset-0 -z-10 bg-slate-950/40" aria-hidden="true" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        custom={reduce}
        className="mx-auto max-w-5xl text-center"
      >
        <motion.h1
          variants={child}
            custom={reduce}
          className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Scale Smarter with
          <span className="block bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-200 bg-clip-text text-transparent">
            Full-Funnel Digital Marketing
          </span>
        </motion.h1>

        <motion.p
          variants={child}
          custom={reduce}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300"
        >
          We combine performance strategy, creative storytelling, and data intelligence to
          drive sustainable growth across every stage of your customer journey.
        </motion.p>

        {/* CTA Row */}
        <motion.div
          variants={child}
          custom={reduce}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-yellow-400 px-8 py-3 font-semibold text-slate-900 shadow-lg shadow-yellow-400/25 transition hover:scale-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
          >
            <span className="relative z-10">Request a Strategy Call</span>
            <span className="absolute inset-0 -z-10 scale-0 rounded-lg bg-yellow-300 transition-transform duration-300 group-hover:scale-100" />
          </a>
        </motion.div>

        <motion.ul
          variants={child}
          custom={reduce}
          className="mt-10 flex flex-wrap justify-center gap-6 text-xs text-slate-400"
        >
          {['ROI-Driven', 'Experiment Focused', 'Channel-Agnostic', 'Transparent Reporting'].map(item => (
            <li key={item} className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-yellow-400" /> {item}
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </header>
  );
}
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function AboutSplit({
  id = 'about',
  title = 'About Us',
  headingHighlight = 'Growth',
  subtitle = 'We architect sustainable, data-driven marketing systems.',
  body = 'Our multidisciplinary team blends strategy, analytics, creativity, and experimentation to build engines that compound over time. We align channel execution with lifecycle, conversion optimization, and attribution clarity—so every initiative ladders up to durable revenue outcomes.',
  bodyParagraphs,
  imageSrc = '/logo.png',
  imageAlt = 'Team collaboration',
  reverse = false,
  stats = [
    { value: '290%+', label: 'Avg ROI' },
    { value: '93%', label: 'Retention' },
    { value: '1200+', label: 'Experiments' }
  ],
  imageAspect = 'aspect-[4/3]',
  disableMotion = false,
  compact = false,      // existing: moderately tighter
  tightBottom = true,   // keep smaller bottom if desired
  dense = true,         // NEW: when true (default here), reduces BOTH top & bottom padding further
  ultraTight = false,   // NEW: even smaller vertical padding
  className = ''
}) {
  const prefersReduced = useReducedMotion();
  const reduce = disableMotion || prefersReduced;

  // Motion variants
  const container = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.7,
        ease: [0.16, 1, 0.3, 1],
        when: 'beforeChildren',
        staggerChildren: reduce ? 0 : 0.12
      }
    }
  };
  const item = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const MotionWrapper = disableMotion ? 'div' : motion.div;
  const hasStats = Array.isArray(stats) && stats.length > 0;

  // Vertical spacing logic (fully simplified & tightened)
  // Priority: ultraTight > dense > compact > default
  let topPad;
  let bottomPad;

  if (ultraTight) {
    // Minimal breathing room
    topPad = 'pt-10 md:pt-12';
    bottomPad = tightBottom ? 'pb-8 md:pb-10' : 'pb-12 md:pb-14';
  } else if (dense) {
    // Smaller than previous version
    if (compact) {
      topPad = 'pt-12 md:pt-14';
      bottomPad = tightBottom ? 'pb-9 md:pb-11' : 'pb-14 md:pb-16';
    } else {
      topPad = 'pt-16 md:pt-18';
      bottomPad = tightBottom ? 'pb-12 md:pb-16' : 'pb-18 md:pb-20';
    }
  } else if (compact) {
    // Legacy compact (still reduced vs full)
    topPad = 'pt-14 md:pt-16';
    bottomPad = tightBottom ? 'pb-10 md:pb-12' : 'pb-16 md:pb-18';
  } else {
    // Legacy full (not used now if dense=true)
    topPad = 'pt-24 md:pt-28';
    bottomPad = tightBottom ? 'pb-16 md:pb-20' : 'pb-24 md:pb-28';
  }

  // Internal spacing tuned for tighter vertical rhythm
  const outerGap = ultraTight
    ? 'gap-8 md:gap-10'
    : dense
    ? compact
      ? 'gap-9 md:gap-12'
      : 'gap-12 md:gap-16'
    : compact
    ? 'gap-10 md:gap-14'
    : 'gap-14 md:gap-20';

  const subtitleMt = ultraTight ? 'mt-3' : dense ? (compact ? 'mt-3.5' : 'mt-4') : compact ? 'mt-4' : 'mt-5';
  const bodyMt = ultraTight ? 'mt-4' : dense ? 'mt-5' : compact ? 'mt-5' : 'mt-6';
  const statsMt = ultraTight ? 'mt-6' : dense ? 'mt-7' : compact ? 'mt-8' : 'mt-10';

  return (
    <section
      id={id}
      className={`relative overflow-hidden bg-slate-950 px-6 ${topPad} ${bottomPad} text-white md:px-10 lg:px-16 ${className}`}
      aria-labelledby={`${id}-heading`}
    >
      {/* Background Accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 20% 25%, rgba(250,204,21,0.08), transparent 60%)'
        }}
      />

      <MotionWrapper
        initial={disableMotion ? undefined : 'hidden'}
        whileInView={disableMotion ? undefined : 'visible'}
        viewport={disableMotion ? undefined : { once: true, amount: 0.35 }}
        variants={disableMotion ? undefined : container}
        className={`mx-auto flex max-w-7xl flex-col items-center ${outerGap} ${
          reverse ? 'md:flex-row-reverse' : 'md:flex-row'
        }`}
      >
        {/* Image */}
        <MotionWrapper
          variants={disableMotion ? undefined : item}
          className="w-full md:w-1/2"
        >
          <div
            className={`group relative w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 ${imageAspect} shadow-[0_8px_32px_-10px_rgba(0,0,0,0.6)]`}
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallback = e.currentTarget.parentElement?.querySelector('.fallback');
                if (fallback) fallback.classList.remove('hidden');
              }}
            />
            <div className="fallback hidden absolute inset-0 flex items-center justify-center text-sm text-slate-500">
              Image unavailable
            </div>
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-yellow-400/10 via-transparent to-transparent" />
          </div>
        </MotionWrapper>

        {/* Text */}
        <MotionWrapper
          variants={disableMotion ? undefined : item}
          className="w-full md:w-1/2"
        >
          <h2
            id={`${id}-heading`}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {title}{' '}
            {headingHighlight && (
              <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-200 bg-clip-text text-transparent">
                {headingHighlight}
              </span>
            )}
          </h2>

          {subtitle && (
            <p className={`${subtitleMt} text-lg leading-relaxed text-slate-300`}>
              {subtitle}
            </p>
          )}

          {bodyParagraphs && bodyParagraphs.length > 0 ? (
            <div className={`${bodyMt} space-y-4 text-sm leading-relaxed text-slate-400`}>
              {bodyParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          ) : (
            body && (
              <p className={`${bodyMt} text-sm leading-relaxed text-slate-400`}>
                {body}
              </p>
            )
          )}

          {hasStats && (
            <ul
              className={`${statsMt} grid max-w-md gap-4`}
              style={{
                gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))'
              }}
            >
              {stats.map((s) => (
                <li
                  key={s.label}
                  className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/40 px-3 py-4"
                >
                  <span className="text-base font-semibold text-yellow-300">
                    {s.value}
                  </span>
                  <span className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                    {s.label}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </MotionWrapper>
      </MotionWrapper>

      <style>{`
        #${id} { scroll-margin-top: 90px; }
      `}</style>
    </section>
  );
}
import React from 'react';
import {
  FiSearch,
  FiTarget,
  FiPenTool,
  FiMail,
  FiBarChart2,
  FiTrendingUp,
  FiUsers
} from 'react-icons/fi';

const SERVICES = [
  { icon: FiSearch,      title: 'SEO & Organic Growth',      desc: 'Technical optimization, content architecture, and authority development.' },
  { icon: FiTarget,      title: 'Performance / PPC',         desc: 'High‑intent paid search & social campaigns engineered for ROAS.' },
  { icon: FiPenTool,     title: 'Content Strategy',          desc: 'Pillar clusters, messaging playbooks, and conversion copy.' },
  { icon: FiMail,        title: 'Email & Lifecycle',         desc: 'Segmentation, automated flows, and retention optimization.' },
  { icon: FiBarChart2,   title: 'Analytics & Attribution',   desc: 'Dashboarding, event design, and multi‑touch insight.' },
  { icon: FiTrendingUp,  title: 'CRO & Experimentation',     desc: 'Structured testing to improve funnel conversion efficiency.' },
  { icon: FiUsers,       title: 'Social & Community',        desc: 'Platform‑native creative and audience engagement systems.' }
];

/**
 * Services
 *
 * Simplified + tighter vertical spacing as requested.
 * New spacing prop (optional): 'micro' | 'tight' | 'normal' | 'loose'
 *  - micro  : minimal padding (smallest)
 *  - tight  : small (default)
 *  - normal : moderate
 *  - loose  : large (original feel)
 *
 * Usage:
 *  <Services />                // tight (reduced gap)
 *  <Services spacing="micro" /> // ultra minimal
 *  <Services spacing="normal" />
 *  <Services spacing="loose" />
 */
export default function Services({
  spacing = 'tight',
  className = ''
}) {
  let topPad = 'pt-14 md:pt-16';
  let bottomPad = 'pb-12 md:pb-14';

  switch (spacing) {
    case 'micro':
      topPad = 'pt-10 md:pt-12';
      bottomPad = 'pb-8 md:pb-10';
      break;
    case 'tight':
      topPad = 'pt-12 md:pt-14';
      bottomPad = 'pb-10 md:pb-12';
      break;
    case 'normal':
      topPad = 'pt-16 md:pt-20';
      bottomPad = 'pb-14 md:pb-18';
      break;
    case 'loose':
      topPad = 'pt-24 md:pt-28';
      bottomPad = 'pb-24 md:pb-28';
      break;
    default:
      break;
  }

  return (
    <section
      id="services"
      className={`relative bg-slate-950 px-6 ${topPad} ${bottomPad} text-white md:px-10 lg:px-16 ${className}`}
      aria-labelledby="services-heading"
    >
      {/* Background accent */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(250,204,21,0.07),transparent_60%)]" />

      <div className="mx-auto max-w-6xl">
        <header className="max-w-3xl">
          <h2
            id="services-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Our <span className="text-yellow-400">Services</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Focused capabilities that work together to drive sustainable growth.
          </p>
        </header>

        {/* Grid (reduced top margin from mt-14 -> mt-8 for tighter spacing) */}
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <li
              key={title}
              className="group relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition hover:border-yellow-400/40 hover:bg-slate-900/60"
            >
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400/10 text-yellow-300 ring-1 ring-yellow-300/20">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold text-white">{title}</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">{desc}</p>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        #services { scroll-margin-top: 90px; }
      `}</style>
    </section>
  );
}
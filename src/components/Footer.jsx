import React from 'react';

/**
 * Footer (newsletter removed, "Connect With Us" social media links added)
 * Class update per request: top-level footer now uses "bg-slate-950 mt-0"
 */
export default function Footer({
  navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: 'Contact' }
  ],
  brand = { name: 'Digital', highlight: 'Sols', href: '/' },
  social = [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com',
      icon: (
        <svg
          width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2c-1.105 0-2 .895-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      )
    },
    {
      label: 'X',
      href: 'https://twitter.com',
      icon: (
        <svg
          width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M18 2h3l-8 9 8 11h-3l-7-9-7 9H1l8-11L1 2h3l7 9 7-9z" />
        </svg>
      )
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com',
      icon: (
        <svg
          width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      )
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com',
      icon: (
        <svg
          width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58Z" />
          <path d="m9.75 15.02 5.5-3.02-5.5-3.02v6.04z" />
        </svg>
      )
    },
    {
      label: 'GitHub',
      href: 'https://github.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd" clipRule="evenodd"
            d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.5-3.9-1.5-.5-1.1-1.2-1.4-1.2-1.4-1-.7.1-.7.1-.7 1.1.1 1.6 1.2 1.6 1.2 1 .1.7 1.9 3 1.3.1-.8.4-1.3.7-1.6-2.6-.3-5.4-1.3-5.4-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3 0 0 1-.3 3.3 1.2a11.2 11.2 0 0 1 6 0C19 5.3 20 5.6 20 5.6c.6 1.5.2 2.7.1 3 .8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.3.8 1 .8 2.1v3.1c0 .3.2.7.8.6A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
          />
        </svg>
      )
    }
  ],
  contact = {
    email: 'hello@youragency.com',
    phone: '+1 (555) 123‑9876',
    addressLines: ['123 Growth Ave', 'Suite 200', 'Austin, TX']
  },
  legalLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' }
  ]
}) {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative bg-slate-950 mt-0 border-t border-slate-800/60 pt-20 text-slate-300"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>

      {/* Accent background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 30% 20%, rgba(250,204,21,0.05), transparent 60%)'
        }}
      />

      <div className="mx-auto grid max-w-7xl gap-16 px-6 sm:px-10 lg:px-16 lg:grid-cols-12">
        {/* Brand / Intro */}
        <div className="lg:col-span-4">
          <a
            href={brand.href || '/'}
            className="text-2xl font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 rounded"
          >
            {brand.name}
            {brand.highlight && (
              <span className="text-yellow-300">{brand.highlight}</span>
            )}
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
            Sustainable, compounding growth through data, creative experimentation,
            and full‑funnel strategy.
          </p>
        </div>

        {/* Navigation */}
        <div className="lg:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Navigate
          </h3>
          <ul className="mt-6 space-y-4 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded px-0.5 py-0.5 text-slate-300 transition hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Contact
          </h3>
          <ul className="mt-6 space-y-4 text-sm">
            {contact.email && (
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 rounded"
                >
                  {contact.email}
                </a>
              </li>
            )}
            {contact.phone && (
              <li>
                <a
                  href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                  className="transition hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 rounded"
                >
                  {contact.phone}
                </a>
              </li>
            )}
            {contact.addressLines?.length > 0 && (
              <li className="text-slate-400">
                <address className="not-italic leading-relaxed">
                  {contact.addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            )}
          </ul>
        </div>

        {/* Connect With Us */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Connect With Us
          </h3>
          <p className="mt-6 text-sm leading-relaxed text-slate-400">
            Follow us for insights, frameworks, and growth experiments.
          </p>
          <ul className="mt-6 flex flex-wrap gap-4">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/40 text-slate-400 transition hover:border-yellow-400/40 hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
                  title={s.label}
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-16 border-t border-slate-800/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              &copy; {year} {brand.name}
              {brand.highlight && <span>{brand.highlight}</span>}. All rights reserved.
            </span>
            <span className="hidden sm:inline-block text-slate-600">|</span>
            <ul className="flex flex-wrap items-center gap-4">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="rounded px-0.5 py-0.5 transition hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <span className="text-[10px] uppercase tracking-wide text-slate-600">
            Built for Performance
          </span>
        </div>
      </div>

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="group fixed bottom-6 right-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-300 backdrop-blur-sm transition hover:border-yellow-400/40 hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
      >
        <svg
          width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"
          className="transition-transform group-hover:-translate-y-0.5"
        >
          <path d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
}
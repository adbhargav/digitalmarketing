import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link as ScrollLink, scroller } from 'react-scroll';

const NAV_LINKS = [
  { to: 'hero', label: 'Home', mode: 'scroll' },
  { to: 'about', label: 'About', mode: 'scroll' },     // ensure <section id="about">
  { to: 'services', label: 'Services', mode: 'scroll' },
  { to: 'contact', label: 'Contact', mode: 'scroll' }
];

export default function Header({
  hideOnScroll = true,
  shrinkOnScroll = true,
  transparentUntilScroll = true
}) {
  const [open, setOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(72);
  const [scrolled, setScrolled] = useState(false);
  const [scrollDir, setScrollDir] = useState('up');
  const headerRef = useRef(null);
  const prevFocusRef = useRef(null);
  const isHome = typeof window !== 'undefined' ? window.location.pathname === '/' : true;

  // Reduced motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Height tracking
  const updateHeaderHeight = useCallback(() => {
    if (headerRef.current) {
      const h = headerRef.current.offsetHeight;
      setHeaderHeight(h);
      document.documentElement.style.setProperty('--header-height', `${h}px`);
    }
  }, []);
  useEffect(() => {
    updateHeaderHeight();
    window.addEventListener('resize', updateHeaderHeight);
    return () => window.removeEventListener('resize', updateHeaderHeight);
  }, [updateHeaderHeight]);

  // Scroll behavior
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (hideOnScroll) {
        if (y > lastY + 6) setScrollDir('down');
        else if (y < lastY - 6) setScrollDir('up');
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [hideOnScroll]);

  // Lock body scroll + focus when mobile menu open
  useEffect(() => {
    if (open) {
      prevFocusRef.current = document.activeElement;
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        const first = document.getElementById('mobile-first-link');
        first?.focus();
      });
    } else {
      document.documentElement.style.overflow = '';
      if (prevFocusRef.current instanceof HTMLElement) {
        prevFocusRef.current.focus({ preventScroll: true });
      }
    }
  }, [open]);

  // Escape + focus trap
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab') {
        const focusable = headerRef.current?.querySelectorAll(
          'a[href], button:not([disabled])'
        );
        if (!focusable?.length) return;
        const list = Array.from(focusable);
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open]);

  // Navigation helper
  const handleNav = (target, mode) => {
    if (!target) return;
    if (mode === 'route') {
      window.location.href = '/about';
      return;
    }
    if (isHome) {
      scroller.scrollTo(target, {
        smooth: !prefersReducedMotion,
        duration: prefersReducedMotion ? 0 : 500,
        offset: -headerHeight
      });
    } else {
      window.location.href = `/#${target}`;
    }
    setOpen(false);
  };

  const linkScrollProps = (to) => ({
    to,
    spy: true,
    smooth: !prefersReducedMotion,
    offset: -headerHeight,
    duration: prefersReducedMotion ? 0 : 500,
    activeClass: 'is-active'
  });

  const headerBase = 'fixed top-0 inset-x-0 z-50 transition-[transform,height,background-color,backdrop-filter] duration-300';
  const transparencyClasses = transparentUntilScroll
    ? scrolled ? 'bg-slate-950/80 backdrop-blur-md' : 'bg-transparent'
    : 'bg-slate-950/80 backdrop-blur-md';
  const shrinkClasses = shrinkOnScroll ? (scrolled ? 'h-14' : 'h-20') : 'h-20';
  const hideClasses =
    hideOnScroll && scrolled && scrollDir === 'down' && !open
      ? '-translate-y-full'
      : 'translate-y-0';

  return (
    <header
      ref={headerRef}
      className={`${headerBase} ${transparencyClasses} ${shrinkClasses} ${hideClasses} border-b border-slate-800/40`}
      aria-label="Primary site header"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-yellow-400/25 to-transparent" />
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          className="text-xl sm:text-2xl font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 rounded"
        >
          Digital<span className="text-yellow-300">Sols</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:block" aria-label="Primary navigation">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                {isHome && l.mode === 'scroll' ? (
                  <ScrollLink
                    {...linkScrollProps(l.to)}
                    className="group relative cursor-pointer px-1 py-2 text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 rounded"
                    aria-label={`Go to ${l.label}`}
                  >
                    <span>{l.label}</span>
                    <span className="pointer-events-none absolute left-0 bottom-0 h-0.5 w-0 bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-200 transition-all duration-300 group-[.is-active]:w-full group-hover:w-full" />
                  </ScrollLink>
                ) : (
                  <button
                    onClick={() => handleNav(l.to, l.mode)}
                    className="group relative px-1 py-2 text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 rounded"
                  >
                    {l.label}
                    <span className="pointer-events-none absolute left-0 bottom-0 h-0.5 w-0 bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-200 transition-all duration-300 group-hover:w-full" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen(o => !o)}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-800/40 text-slate-200 transition hover:border-yellow-400/40 hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
        >
          <div className="relative h-5 w-6">
            <span className={`absolute left-0 top-1 block h-0.5 w-full rounded bg-current transition-transform duration-300 ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`absolute left-0 top-1/2 block h-0.5 w-full -translate-y-1/2 rounded bg-current transition-opacity duration-300 ${open ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`absolute left-0 bottom-1 block h-0.5 w-full rounded bg-current transition-transform duration-300 ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'}`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col gap-2 px-6 pb-8 pt-4">
            {NAV_LINKS.map((l, idx) => (
              <li key={l.to}>
                {isHome && l.mode === 'scroll' ? (
                  <ScrollLink
                    {...linkScrollProps(l.to)}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800/60 hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
                    id={idx === 0 ? 'mobile-first-link' : undefined}
                  >
                    {l.label}
                  </ScrollLink>
                ) : (
                  <button
                    onClick={() => handleNav(l.to, l.mode)}
                    id={idx === 0 ? 'mobile-first-link' : undefined}
                    className="w-full rounded-lg px-3 py-3 text-left text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800/60 hover:text-yellow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
                  >
                    {l.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
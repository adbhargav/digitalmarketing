import React, { useState } from 'react';

/**
 * ContactSplit (tightened spacing)
 *
 * Added a spacing prop to control vertical padding & internal top margins:
 *  spacing: 'micro' | 'tight' | 'normal' | 'loose'
 *    micro  = minimal (smallest gap)
 *    tight  = small (default now to reduce gap)
 *    normal = comfortable
 *    loose  = large (original feel)
 *
 * Default changed from large (pt-24) to tight (smaller top pad + reduced internal mt-*).
 */
export default function ContactSplit({
  id = 'contact',
  title = 'Let’s Work',
  highlight = 'Together',
  intro = 'Tell us about your goals and current challenges. We’ll respond with next steps and strategic recommendations.',
  details = [
    { label: 'Email', value: 'hello@youragency.com', href: 'mailto:hello@youragency.com' },
    { label: 'Phone', value: '+1 (555) 123‑9876', href: 'tel:+15551239876' },
    { label: 'Hours', value: 'Mon–Fri 9–6 (UTC‑5)' }
  ],
  bullets = [
    '1–2 business day response',
    'Optional NDA on request',
    'Actionable first call'
  ],
  onSubmit,
  spacing = 'tight',           // NEW
  className = ''
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  // Determine outer vertical padding based on spacing level
  let topPad = 'pt-16 md:pt-20';
  let bottomPad = 'pb-4 md:pb-6'; // slight bottom to avoid elements flush to edge (original was pb-0)
  let introMt = 'mt-5';
  let detailsMt = 'mt-8';
  let bulletsMt = 'mt-8';
  let gridGap = 'gap-14';
  let formPadding = 'p-7 md:p-8';
  let formGap = 'gap-5';

  switch (spacing) {
    case 'micro':
      topPad = 'pt-10 md:pt-12';
      bottomPad = 'pb-4 md:pb-5';
      introMt = 'mt-4';
      detailsMt = 'mt-6';
      bulletsMt = 'mt-6';
      gridGap = 'gap-10';
      formPadding = 'p-6';
      formGap = 'gap-5';
      break;
    case 'tight':
      topPad = 'pt-12 md:pt-14';
      bottomPad = 'pb-5 md:pb-6';
      introMt = 'mt-4';
      detailsMt = 'mt-7';
      bulletsMt = 'mt-7';
      gridGap = 'gap-12';
      formPadding = 'p-6 md:p-7';
      formGap = 'gap-5';
      break;
    case 'normal':
      topPad = 'pt-18 md:pt-22';
      bottomPad = 'pb-6 md:pb-8';
      introMt = 'mt-5';
      detailsMt = 'mt-9';
      bulletsMt = 'mt-9';
      gridGap = 'gap-14';
      formPadding = 'p-8';
      formGap = 'gap-6';
      break;
    case 'loose':
      topPad = 'pt-24 md:pt-28';
      bottomPad = 'pb-8 md:pb-10';
      introMt = 'mt-6';
      detailsMt = 'mt-10';
      bulletsMt = 'mt-10';
      gridGap = 'gap-16';
      formPadding = 'p-9';
      formGap = 'gap-6';
      break;
    default:
      break;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      if (onSubmit) {
        await onSubmit(form);
      } else {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            company: form.company,
            budget: form.budget,
            goals: form.message
          })
        });
        if (!res.ok) throw new Error('Request failed');
      }
      setStatus('success');
      setForm({ name: '', email: '', company: '', budget: '', message: '' });
    } catch (err) {
      setStatus('error');
    } finally {
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section
      id={id}
      className={`relative bg-slate-950 px-6 ${topPad} ${bottomPad} md:px-10 lg:px-16 text-white ${className}`}
      aria-labelledby={`${id}-heading`}
    >
      {/* Background accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(circle at 20% 25%, rgba(250,204,21,0.08), transparent 60%)'
        }}
      />

      <div className={`mx-auto grid max-w-7xl ${gridGap} lg:grid-cols-2`}>
        {/* LEFT */}
        <div className="max-w-xl">
          <h2
            id={`${id}-heading`}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {title}{' '}
            <span className="bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-200 bg-clip-text text-transparent">
              {highlight}
            </span>
          </h2>
          <p className={`${introMt} text-lg leading-relaxed text-slate-300`}>
            {intro}
          </p>

            {/* Contact details */}
          <ul className={`${detailsMt} space-y-3`}>
            {details.map((d) => (
              <li
                key={d.label}
                className="flex flex-col sm:flex-row sm:items-center sm:gap-3"
              >
                <span className="w-28 shrink-0 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {d.label}
                </span>
                {d.href ? (
                  <a
                    href={d.href}
                    className="text-sm font-medium text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 rounded"
                  >
                    {d.value}
                  </a>
                ) : (
                  <span className="text-sm font-medium text-slate-200">
                    {d.value}
                  </span>
                )}
              </li>
            ))}
          </ul>

          {bullets.length > 0 && (
            <ul className={`${bulletsMt} space-y-2.5`}>
              {bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-sm text-slate-400"
                >
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-yellow-400" />
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* RIGHT: Form */}
        <div className="lg:pl-2">
          <form
            onSubmit={handleSubmit}
            className={`grid ${formGap} rounded-2xl border border-slate-800 bg-slate-900/40 ${formPadding} backdrop-blur-sm`}
            aria-describedby={`${id}-privacy`}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-400">
                  Name
                </label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900/40 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-yellow-400/60 focus:outline-none focus:ring-2 focus:ring-yellow-300/30"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-400">
                  Email
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900/40 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-yellow-400/60 focus:outline-none focus:ring-2 focus:ring-yellow-300/30"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-400">
                  Company / Site
                </label>
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="example.com"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900/40 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-yellow-400/60 focus:outline-none focus:ring-2 focus:ring-yellow-300/30"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-400">
                  Approx Budget (Monthly)
                </label>
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900/40 px-4 py-3 text-sm text-white focus:border-yellow-400/60 focus:outline-none focus:ring-2 focus:ring-yellow-300/30"
                >
                  <option value="">Select</option>
                  <option value="<2k">&lt; $2k</option>
                  <option value="2k-5k">$2k – $5k</option>
                  <option value="5k-10k">$5k – $10k</option>
                  <option value="10k+">$10k+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-400">
                Goals / Challenges
              </label>
              <textarea
                required
                name="message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                placeholder="Share current performance, targets, blockers..."
                className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900/40 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-yellow-400/60 focus:outline-none focus:ring-2 focus:ring-yellow-300/30"
              />
            </div>

            {/* Honeypot anti-spam */}
            <input
              type="text"
              name="extra_field"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              onChange={() => {}}
            />

            <p id={`${id}-privacy`} className="text-[11px] text-slate-500">
              We only use this information to respond to your inquiry.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center justify-center rounded-lg bg-yellow-400 px-7 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-yellow-400/25 transition hover:scale-[1.025] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
              >
                {status === 'sending'
                  ? 'Sending...'
                  : status === 'success'
                  ? 'Sent ✓'
                  : 'Send Message'}
              </button>
              {status === 'error' && (
                <span className="text-xs font-medium text-rose-400">
                  Error. Try again.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>

      <style>{`
        #${id} { scroll-margin-top: 90px; }
      `}</style>
    </section>
  );
}

/*
Quick usage:

Tight (default reduced spacing):
<ContactSplit />

Ultra minimal:
<ContactSplit spacing="micro" />

More space (original feel):
<ContactSplit spacing="loose" />

Return to moderate:
<ContactSplit spacing="normal" />
*/
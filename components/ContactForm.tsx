"use client";

import { useState } from 'react';

const SERVICES = [
  'AI Automations',
  'Machine Learning',
  'Website Design/Redesign',
  'AI Callers & Messaging',
  'Dashboards',
  'Social & Market Management',
];

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);
    const form = new FormData(e.currentTarget);

    const payload = {
      name: String(form.get('name') || '').trim(),
      email: String(form.get('email') || '').trim(),
      company: String(form.get('company') || '').trim(),
      budget: String(form.get('budget') || '').trim(),
      services: SERVICES.filter((s) => form.get(s) === 'on'),
      message: String(form.get('message') || '').trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setLoading(false);
      setError('Please fill name, email, and message.');
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Request failed');
      setSuccess('Thanks! We will get back within 1 business day.');
      (e.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-300 mb-1">Name</label>
          <input name="name" required className="w-full rounded-lg bg-slate-800/70 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-nexia-primary" />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Email</label>
          <input name="email" type="email" required className="w-full rounded-lg bg-slate-800/70 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-nexia-primary" />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Company</label>
          <input name="company" className="w-full rounded-lg bg-slate-800/70 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-nexia-primary" />
        </div>
        <div>
          <label className="block text-sm text-slate-300 mb-1">Budget</label>
          <select name="budget" className="w-full rounded-lg bg-slate-800/70 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-nexia-primary">
            <option>Undisclosed</option>
            <option>$5k?$10k</option>
            <option>$10k?$25k</option>
            <option>$25k?$50k</option>
            <option>$50k+</option>
          </select>
        </div>
      </div>

      <div>
        <div className="block text-sm text-slate-300 mb-1">Services</div>
        <div className="grid sm:grid-cols-2 gap-2">
          {SERVICES.map((s) => (
            <label key={s} className="flex items-center gap-2 text-sm text-slate-300 bg-slate-800/70 border border-white/10 rounded-lg px-3 py-2">
              <input type="checkbox" name={s} />
              {s}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm text-slate-300 mb-1">What do you want to build?</label>
        <textarea name="message" required rows={5} className="w-full rounded-lg bg-slate-800/70 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-nexia-primary" />
      </div>

      {error && <div className="text-sm text-red-400">{error}</div>}
      {success && <div className="text-sm text-emerald-400">{success}</div>}

      <button disabled={loading} className="btn-primary w-full sm:w-auto">
        {loading ? 'Sending?' : 'Send request'}
      </button>
    </form>
  );
}

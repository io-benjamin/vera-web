'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

const field = 'mt-2 w-full border-[1.5px] border-ink bg-paper px-4 py-3.5 text-[17px]';

export default function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error' | 'fallback'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setState('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (res.ok) return setState('sent');
      const j = await res.json().catch(() => ({}));
      if (res.status === 400) {
        setError(j.error || 'Please check the form.');
        return setState('error');
      }
      setState('fallback');
    } catch {
      setState('fallback');
    }
  }

  if (state === 'sent') {
    return (
      <div role="status" className="border-[1.5px] border-ink bg-paper p-8">
        <h2 className="font-display text-[40px]">Got it. Thanks!</h2>
        <p className="mt-2 text-[18px] text-body">We&apos;ll reply within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[15px] font-semibold">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-[15px] font-semibold">
          Email
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block text-[15px] font-semibold">
          Business name
          <input name="business" autoComplete="organization" className={field} />
        </label>
        <label className="block text-[15px] font-semibold">
          Website (if you have one)
          <input name="website" inputMode="url" placeholder="yourbusiness.com" className={field} />
        </label>
      </div>
      <label className="block text-[15px] font-semibold">
        What are you interested in?
        <select name="interest" className={field} defaultValue="assessment">
          <option value="seo">Getting found on Google</option>
          <option value="ai">Saving time on busywork</option>
          <option value="reporting">Seeing my numbers in one place</option>
          <option value="assessment">A business assessment</option>
          <option value="website">A new website</option>
          <option value="not-sure">Not sure yet</option>
        </select>
      </label>
      <label className="block text-[15px] font-semibold">
        Anything we should know?
        <textarea name="message" rows={5} className={field} />
      </label>
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input name="company_site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state === 'error' && <p role="alert" className="font-semibold text-[#9b2c1d]">{error}</p>}
      {state === 'fallback' && (
        <p role="alert" className="text-[17px]">
          The form isn&apos;t connected yet. Please email us at{' '}
          <a href={`mailto:${site.email}`} className="link-underline font-semibold">{site.email}</a>.
        </p>
      )}
      <div>
        <button type="submit" disabled={state === 'sending'} className="btn btn-forest text-[17px] disabled:opacity-60">
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  );
}

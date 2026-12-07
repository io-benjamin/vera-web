'use client';

import { createBrowserClient } from '@supabase/ssr';
import { useState } from 'react';

export function LoginForm({ next, linkError }: { next?: string; linkError?: boolean }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [message, setMessage] = useState(linkError ? 'That sign-in link expired or was already used. Send a new one.' : '');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState('sending');
    const supabase = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const callback = new URL('/portal/auth/callback', window.location.origin);
    if (next) callback.searchParams.set('next', next);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      // Only people Vera has invited can sign in.
      options: { emailRedirectTo: callback.toString(), shouldCreateUser: false },
    });
    if (error) {
      setState('error');
      setMessage("We couldn't send a link to that address. Check the spelling, or email hello@tryvera.dev for access.");
    } else {
      setState('sent');
    }
  }

  if (state === 'sent') {
    return (
      <p className="text-sm" role="status">
        Check your email. We sent a sign-in link to <strong>{email}</strong>.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="portal-mono block text-xs uppercase tracking-[0.08em] text-portal-muted">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 w-full border-[1.5px] border-portal-ink bg-portal-surface px-3 py-2.5 text-portal-ink outline-none focus:border-portal-accent"
        />
      </div>
      <button
        type="submit"
        disabled={state === 'sending'}
        className="min-h-[44px] w-full bg-portal-ink px-4 py-2.5 font-semibold text-portal-bg hover:bg-portal-accent disabled:opacity-60"
      >
        {state === 'sending' ? 'Sending…' : 'Email me a sign-in link'}
      </button>
      {message && (
        <p className="text-sm text-portal-bad" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}

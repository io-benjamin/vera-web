'use client';

import { createBrowserClient } from '@supabase/ssr';
import { useState } from 'react';

const inputClass =
  'mt-1.5 w-full border-[1.5px] border-portal-ink bg-portal-surface px-3 py-2.5 text-portal-ink outline-none focus:border-portal-accent';
const labelClass = 'portal-mono block text-xs uppercase tracking-[0.08em] text-portal-muted';
const buttonClass =
  'min-h-[44px] w-full bg-portal-ink px-4 py-2.5 font-semibold text-portal-bg hover:bg-portal-accent disabled:opacity-60';

function client() {
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
}

// Email + password sign-in. Accounts are invite-only, so there is no sign-up here.
// "Forgot password" emails a reset link that lands on /portal/set-password.
export function LoginForm({ next, linkError }: { next?: string; linkError?: boolean }) {
  const [mode, setMode] = useState<'signin' | 'forgot' | 'sent'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(linkError ? 'That link expired or was already used. Try again.' : '');

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    const { error } = await client().auth.signInWithPassword({ email, password });
    if (error) {
      setBusy(false);
      setMessage("That email and password don't match. Try again, or reset your password.");
      return;
    }
    // Full navigation so the server sees the new session cookie.
    window.location.assign(next && next.startsWith('/portal') && !next.startsWith('//') ? next : '/portal');
  }

  async function sendReset(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    const callback = new URL('/portal/auth/callback', window.location.origin);
    callback.searchParams.set('next', '/portal/set-password');
    const { error } = await client().auth.resetPasswordForEmail(email, { redirectTo: callback.toString() });
    setBusy(false);
    if (error) setMessage("We couldn't send a reset link. Check the address, or email hello@tryvera.dev.");
    else setMode('sent');
  }

  if (mode === 'sent') {
    return (
      <div className="space-y-3 text-sm" role="status">
        <p>
          If <strong>{email}</strong> has a Vera account, a link to set your password is on its way.
        </p>
        <button type="button" onClick={() => setMode('signin')} className="font-semibold underline">
          Back to sign in
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={mode === 'signin' ? signIn : sendReset} className="space-y-4">
      <div>
        <label htmlFor="email" className={labelClass}>Email</label>
        <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
      </div>
      {mode === 'signin' && (
        <div>
          <label htmlFor="password" className={labelClass}>Password</label>
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </div>
      )}
      <button type="submit" disabled={busy} className={buttonClass}>
        {mode === 'signin' ? (busy ? 'Signing in…' : 'Sign in') : busy ? 'Sending…' : 'Email me a reset link'}
      </button>
      {message && (
        <p className="text-sm text-portal-bad" role="alert">
          {message}
        </p>
      )}
      <p className="text-sm">
        {mode === 'signin' ? (
          <button type="button" onClick={() => { setMode('forgot'); setMessage(''); }} className="underline">
            Forgot your password, or setting it for the first time?
          </button>
        ) : (
          <button type="button" onClick={() => { setMode('signin'); setMessage(''); }} className="underline">
            Back to sign in
          </button>
        )}
      </p>
    </form>
  );
}

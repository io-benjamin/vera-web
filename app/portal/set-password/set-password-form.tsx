'use client';

import { createBrowserClient } from '@supabase/ssr';
import { useState } from 'react';

export function SetPasswordForm() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) return setMessage('Use at least 8 characters.');
    if (password !== confirm) return setMessage("The two passwords don't match.");
    setBusy(true);
    setMessage('');
    const supabase = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setBusy(false);
      setMessage(error.message.includes('different') ? 'Pick a password you haven’t used here before.' : "That didn't work. Try again, or request a new link.");
      return;
    }
    window.location.assign('/portal');
  }

  const input =
    'mt-1.5 w-full border-[1.5px] border-portal-ink bg-portal-surface px-3 py-2.5 text-portal-ink outline-none focus:border-portal-accent';
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="pw" className="portal-mono block text-xs uppercase tracking-[0.08em] text-portal-muted">New password</label>
        <input id="pw" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
      </div>
      <div>
        <label htmlFor="pw2" className="portal-mono block text-xs uppercase tracking-[0.08em] text-portal-muted">Confirm password</label>
        <input id="pw2" type="password" required minLength={8} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={input} />
      </div>
      <button type="submit" disabled={busy} className="min-h-[44px] w-full bg-portal-ink px-4 py-2.5 font-semibold text-portal-bg hover:bg-portal-accent disabled:opacity-60">
        {busy ? 'Saving…' : 'Save password'}
      </button>
      {message && <p className="text-sm text-portal-bad" role="alert">{message}</p>}
    </form>
  );
}

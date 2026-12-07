'use client';

import { useState } from 'react';

type Issue = { severity: 'critical' | 'warning' | 'info'; title: string; description: string; recommendation: string };
type Result = { url: string; score: number; loadTimeMs: number; https: boolean; mobile: boolean; title: string | null; issues: Issue[]; saved: boolean };

const sevLabel = { critical: 'Fix first', warning: 'Worth fixing', info: 'Nice to have' } as const;
const sevColor = { critical: '#9b2c1d', warning: '#8a5a00', info: 'var(--muted)' } as const;

export default function WebsiteCheck() {
  const [state, setState] = useState<'idle' | 'running' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState('running');
    setResult(null);
    try {
      const res = await fetch('/api/check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: fd.get('url'), email: fd.get('email') }) });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || 'The check failed.');
      setResult(j);
      setState('done');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The check failed.');
      setState('error');
    }
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="grid gap-4 border-[1.5px] border-ink bg-paper p-6 sm:p-8">
        <label className="block text-[15px] font-semibold">
          Your website
          <input name="url" required inputMode="url" placeholder="yourbusiness.com" className="font-mono mt-2 w-full border-[1.5px] border-ink bg-[var(--cream)] px-4 py-4 text-[17px]" />
        </label>
        <label className="block text-[15px] font-semibold">
          Email <span className="font-normal text-muted">(optional, if you&apos;d like us to follow up with a full rank check)</span>
          <input name="email" type="email" autoComplete="email" className="mt-2 w-full border-[1.5px] border-ink bg-[var(--cream)] px-4 py-4 text-[17px]" />
        </label>
        <div>
          <button type="submit" disabled={state === 'running'} className="btn btn-forest text-[17px] disabled:opacity-60">
            {state === 'running' ? 'Checking…' : 'Run free check'}
          </button>
        </div>
      </form>

      <div aria-live="polite">
        {state === 'error' && <p role="alert" className="mt-6 font-semibold text-[#9b2c1d]">{error}</p>}
        {result && (
          <section className="mt-10" aria-label="Results">
            <div className="flex flex-wrap items-end gap-8 border-b-[1.5px] border-ink pb-6">
              <div>
                <div className="font-mono text-[13px] text-muted">Score for {result.url}</div>
                <div className="font-display text-[96px] leading-none text-forest">{result.score}<span className="text-[40px] text-ink">/100</span></div>
              </div>
              <dl className="font-mono grid grid-cols-3 gap-6 text-[13px]">
                <div><dt className="text-muted">Load</dt><dd className="text-[18px]">{(result.loadTimeMs / 1000).toFixed(1)}s</dd></div>
                <div><dt className="text-muted">HTTPS</dt><dd className="text-[18px]">{result.https ? 'Yes' : 'No'}</dd></div>
                <div><dt className="text-muted">Mobile</dt><dd className="text-[18px]">{result.mobile ? 'Yes' : 'No'}</dd></div>
              </dl>
            </div>
            {result.issues.length === 0 ? (
              <p className="mt-6 text-[18px]">No website issues found. Your Google profile and listings are the next place to look.</p>
            ) : (
              <ul className="mt-2">
                {result.issues.map((i) => (
                  <li key={i.title} className="border-b border-line py-5">
                    <div className="font-mono text-[12px] uppercase tracking-[0.06em]" style={{ color: sevColor[i.severity] }}>{sevLabel[i.severity]}</div>
                    <h3 className="mt-1 text-[19px] font-semibold">{i.title}</h3>
                    <p className="mt-1 text-[16px] text-body">{i.description}</p>
                    <p className="mt-1 text-[16px]"><span className="font-semibold">Fix:</span> {i.recommendation}</p>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 text-[16px] text-muted">
              This checks your website only. Your Google profile, listings and reviews usually matter more for map rankings; the paid audit covers those.
              {result.saved && ' We saved your email and will follow up.'}
            </p>
          </section>
        )}
      </div>
    </div>
  );
}

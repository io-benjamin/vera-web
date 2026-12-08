'use client';

import { useState } from 'react';

type Counts = { critical: number; warning: number; info: number };
type Result = { url: string; score: number; issueCount: number; counts: Counts; saved: boolean };

const sevRows = [
  { key: 'critical', label: 'Fix first', color: '#9b2c1d' },
  { key: 'warning', label: 'Worth fixing', color: '#8a5a00' },
  { key: 'info', label: 'Nice to have', color: 'var(--muted)' },
] as const;

function verdict(score: number) {
  if (score >= 85) return 'In good shape. The gains from here are mostly on your Google profile.';
  if (score >= 60) return 'Decent, with problems that are likely costing you searches.';
  return 'Needs work. Issues here are likely holding back your rankings.';
}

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
          Email <span className="font-normal text-muted">(we&apos;ll send you the full report)</span>
          <input name="email" type="email" required autoComplete="email" className="mt-2 w-full border-[1.5px] border-ink bg-[var(--cream)] px-4 py-4 text-[17px]" />
        </label>
        <p className="text-[14px] text-muted">
          By running the check you agree that Vera may email you about your results. No spam, and you can ask us to stop anytime. See our <a href="/privacy" className="link-underline">privacy policy</a>.
        </p>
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
            <div className="border-b-[1.5px] border-ink pb-6">
              <div className="font-mono text-[13px] text-muted">Score for {result.url}</div>
              <div className="font-display text-[96px] leading-none text-forest">{result.score}<span className="text-[40px] text-ink">/100</span></div>
              <p className="mt-3 text-[18px]">{verdict(result.score)}</p>
            </div>
            <div className="border-b border-line py-6">
              <p className="font-display text-[40px] leading-none">
                {result.issueCount === 0 ? 'No website issues found' : `${result.issueCount} issue${result.issueCount === 1 ? '' : 's'} found`}
              </p>
              {result.issueCount > 0 && (
                <ul className="font-mono mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[14px]">
                  {sevRows.filter((r) => result.counts[r.key] > 0).map((r) => (
                    <li key={r.key}><span style={{ color: r.color }}>{result.counts[r.key]}</span> {r.label.toLowerCase()}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mt-6 border-[1.5px] border-ink bg-paper p-6">
              <p className="text-[18px] font-semibold">
                {result.saved ? "Thanks. We'll email you the full report with what to fix and in what order." : 'Want to know what they are and what to fix first? Get in touch and we\'ll walk you through it.'}
              </p>
              <p className="mt-2 text-[16px] text-body">
                This checks your website only. Your Google profile, listings and reviews usually matter more for map rankings, and we look at those too.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href="/contact" className="btn btn-forest text-[16px]">Talk to us about it</a>
                <a href="/pricing" className="btn btn-line text-[16px]">See the full assessment</a>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

import type { CheckStatus, DataSource } from '@/lib/portal/types';

export function Card({ title, aside, children, className = '' }: { title?: string; aside?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`portal-card p-5 sm:p-6 ${className}`}>
      {(title || aside) && (
        <div className="mb-4 flex items-baseline justify-between gap-3">
          {title && <h2 className="portal-mono text-xs font-semibold uppercase tracking-[0.08em] text-portal-muted">{title}</h2>}
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}

const STATUS: Record<CheckStatus, { icon: string; label: string; cls: string }> = {
  pass: { icon: '✓', label: 'Pass', cls: 'text-portal-good' },
  partial: { icon: '◐', label: 'Partial', cls: 'text-portal-warn' },
  fail: { icon: '✕', label: 'Fail', cls: 'text-portal-bad' },
};

export function StatusChip({ status }: { status: CheckStatus }) {
  const s = STATUS[status];
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium ${s.cls}`}>
      <span aria-hidden>{s.icon}</span>
      {s.label}
    </span>
  );
}

const SOURCE_LABEL: Record<DataSource, string> = {
  sample: 'Sample',
  manual: 'Checked by Vera',
  google_business_profile: 'Google profile',
  search_console: 'Search Console',
  analytics: 'Analytics',
  vera_log: 'Vera logs',
  business_tools: 'Your tools',
};

/** Small label naming where a number came from. Sample data is always flagged. */
export function SourceTag({ source }: { source: DataSource }) {
  const sample = source === 'sample';
  return (
    <span
      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
        sample ? 'portal-tint-warn text-portal-warn' : 'bg-portal-sunken text-portal-muted'
      }`}
      title={sample ? 'Made-up number for the demo; replaced once Google is connected' : undefined}
    >
      {SOURCE_LABEL[source]}
    </span>
  );
}

export function Delta({
  value,
  previous,
  higherIsBetter = true,
  suffix = '',
  period = 'month',
  format = (n: number) => String(n),
}: {
  value: number | null;
  previous: number | null;
  higherIsBetter?: boolean;
  suffix?: string;
  period?: 'month' | 'week';
  format?: (n: number) => string;
}) {
  if (value == null || previous == null) return <span className="text-xs text-portal-muted">No earlier data</span>;
  const diff = Math.round((value - previous) * 100) / 100;
  if (diff === 0) return <span className="text-xs text-portal-muted">Same as last {period}</span>;
  const good = diff > 0 === higherIsBetter;
  const pct = previous ? Math.round((diff / previous) * 100) : null;
  return (
    <span className={`text-xs font-medium ${good ? 'text-portal-good' : 'text-portal-bad'}`}>
      {diff > 0 ? '▲' : '▼'} {format(Math.abs(diff))}
      {suffix}
      {pct != null && ` (${diff > 0 ? '+' : '−'}${Math.abs(pct)}%)`} vs last {period}
    </span>
  );
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }) {
  // Dates are calendar days; format in UTC so they don't shift by time zone.
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
}

export function formatPeriod(period: string) {
  return formatDate(`${period}-01`, { month: 'long', year: 'numeric' });
}

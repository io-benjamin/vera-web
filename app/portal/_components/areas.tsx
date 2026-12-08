import type { Automation, BusinessTool, ServiceArea, WeeklyMetric, WeeklyNumbers } from '@/lib/portal/types';
import { SERVICE_AREAS } from '@/lib/portal/types';
import { Card, Delta, SourceTag, formatDate } from './ui';

// The three service areas of the client dashboard: More customers, Less
// busywork, Clear numbers. A client only sees the areas they pay for.

/** Jump links at the top of the dashboard. Hidden when the client has one area. */
export function AreaNav({ services }: { services: ServiceArea[] }) {
  if (services.length < 2) return null;
  return (
    <nav aria-label="Sections" className="portal-noprint mt-6 flex flex-wrap gap-x-6 gap-y-2 border-b border-portal-line pb-3 text-sm">
      {SERVICE_AREAS.filter((a) => services.includes(a.id)).map((a) => (
        <a key={a.id} href={`#${a.id}`} className="group flex items-baseline gap-2 text-portal-muted hover:text-portal-ink">
          <span className="portal-mono text-[11px]">{a.n}</span>
          <span className="group-hover:underline">{a.label}</span>
        </a>
      ))}
    </nav>
  );
}

/** A titled band for one service area. The heading only shows when the client has more than one area. */
export function AreaSection({ id, showHeading, children }: { id: ServiceArea; showHeading: boolean; children: React.ReactNode }) {
  const area = SERVICE_AREAS.find((a) => a.id === id)!;
  return (
    <section id={id} className={`${showHeading ? 'mt-12' : 'mt-6'} scroll-mt-6`}>
      {showHeading && (
        <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="portal-mono text-xs text-portal-muted">{area.n}</span>
          <h2 className="portal-display text-4xl sm:text-5xl">{area.label}</h2>
          <p className="text-sm text-portal-muted">{area.outcome}</p>
        </div>
      )}
      {children}
    </section>
  );
}

function hours(minutes: number) {
  if (minutes < 60) return { value: String(minutes), unit: 'min' };
  const h = Math.round((minutes / 60) * 10) / 10;
  return { value: String(h), unit: h === 1 ? 'hour' : 'hours' };
}

const AUTOMATION_STATUS = {
  live: { label: 'Running', cls: 'text-portal-good', icon: '●' },
  setting_up: { label: 'Setting up', cls: 'text-portal-warn', icon: '◐' },
  paused: { label: 'Paused', cls: 'text-portal-muted', icon: '○' },
} as const;

/** Less busywork: what Vera's automations handled this month and the time they gave back. */
export function BusyworkPanel({ automations }: { automations: Automation[] }) {
  if (!automations.length) {
    return (
      <Card>
        <p className="portal-display text-3xl">Your first automation is on the way</p>
        <p className="mt-2 max-w-xl text-sm text-portal-muted">
          Once it&apos;s running, you&apos;ll see everything it handled here each month, and how much time it gave back.
        </p>
      </Card>
    );
  }
  const live = automations.filter((a) => a.status === 'live');
  const runs = live.reduce((s, a) => s + (a.runs ?? 0), 0);
  const prevRuns = live.every((a) => a.previousRuns != null) ? live.reduce((s, a) => s + (a.previousRuns ?? 0), 0) : null;
  const saved = hours(live.reduce((s, a) => s + (a.minutesSaved ?? 0), 0));
  const sample = automations.some((a) => a.source === 'sample');

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <Card title="This month" aside={<SourceTag source={sample ? 'sample' : 'vera_log'} />}>
        <dl className="grid grid-cols-2 gap-6">
          <div>
            <dt className="text-sm text-portal-muted">Time given back</dt>
            <dd className="portal-display portal-num mt-1 text-6xl">
              {saved.value}
              <span className="ml-1 text-base font-normal text-portal-muted">{saved.unit}</span>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-portal-muted">Jobs handled</dt>
            <dd className="portal-display portal-num mt-1 text-6xl">{runs}</dd>
            <dd className="mt-1">
              <Delta value={runs} previous={prevRuns} />
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-portal-muted">
          {live.length} of {automations.length} running. Time is what each job would have taken you by hand.
        </p>
      </Card>
      <Card title="What runs for you">
        <ul className="divide-y divide-portal-line">
          {automations.map((a) => {
            const st = AUTOMATION_STATUS[a.status];
            return (
              <li key={a.id} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className="font-medium">{a.name}</p>
                  <p className="text-sm text-portal-muted">{a.does}</p>
                  <p className={`mt-1 text-xs font-medium ${st.cls}`}>
                    <span aria-hidden>{st.icon}</span> {st.label}
                  </p>
                </div>
                {a.status === 'live' && a.runs != null && (
                  <div className="shrink-0 text-right">
                    <p className="portal-display portal-num text-3xl">{a.runs}</p>
                    <p className="text-xs text-portal-muted">
                      times{a.minutesSaved ? ` · ${hours(a.minutesSaved).value} ${hours(a.minutesSaved).unit} saved` : ''}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}

const money = (n: number, cents: boolean) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });

function formatWeekly(m: WeeklyMetric, n: number) {
  if (m.format === 'money') return money(n, n < 100 && !Number.isInteger(n));
  if (m.format === 'percent') return `${Math.round(n * 100)}%`;
  return n.toLocaleString('en-US');
}

function ToolsList({ tools }: { tools: BusinessTool[] }) {
  if (!tools.length) return null;
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs">
      {tools.map((t) => (
        <li key={t.name} className="inline-flex items-center gap-1.5">
          <span aria-hidden className={`inline-block h-2 w-2 rounded-full ${t.status === 'connected' ? 'bg-portal-good' : 'bg-portal-line'}`} />
          <span className={t.status === 'connected' ? '' : 'text-portal-muted'}>
            {t.name} <span className="text-portal-muted">· {t.kind}{t.status === 'connected' ? '' : ', not connected yet'}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Clear numbers: the weekly plain-English summary and the few numbers behind it. */
export function NumbersPanel({ weekly, tools }: { weekly: WeeklyNumbers | null | undefined; tools: BusinessTool[] }) {
  if (!weekly) {
    return (
      <Card>
        <p className="portal-display text-3xl">Your first weekly summary is on the way</p>
        <p className="mt-2 max-w-xl text-sm text-portal-muted">
          Once your sales and accounting tools are connected, you&apos;ll get a short summary here every Monday: what changed, and what to look at next.
        </p>
        {tools.length > 0 && (
          <div className="mt-4">
            <ToolsList tools={tools} />
          </div>
        )}
      </Card>
    );
  }
  return (
    <div className="space-y-6">
      <Card title={`Week of ${formatDate(weekly.weekOf, { month: 'long', day: 'numeric' })}`} aside={<SourceTag source={weekly.source} />}>
        <p className="max-w-3xl text-lg leading-relaxed">{weekly.summary}</p>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {weekly.metrics.map((m) => (
            <div key={m.id} className="border-t border-portal-line pt-3">
              <p className="text-sm text-portal-muted">{m.label}</p>
              <p className="portal-display portal-num mt-1 text-4xl">{m.value == null ? '—' : formatWeekly(m, m.value)}</p>
              <Delta value={m.value} previous={m.previous} higherIsBetter={m.higherIsBetter ?? true} period="week" format={(n) => formatWeekly(m, n)} />
            </div>
          ))}
        </div>
      </Card>
      <div className="grid gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Card title="What stood out">
          {weekly.highlights.length ? (
            <ul className="space-y-2.5 text-sm">
              {weekly.highlights.map((h, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-portal-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-portal-muted">A quiet week. Nothing unusual.</p>
          )}
        </Card>
        <Card title="Pulled from">
          {tools.length ? <ToolsList tools={tools} /> : <p className="text-sm text-portal-muted">Your tools show here once connected.</p>}
        </Card>
      </div>
    </div>
  );
}

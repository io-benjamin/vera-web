import type { Competitor, Connection, Metric, RankingRow, ReviewSummary, ScoreCheck, SearchQueryRow, WorkItem } from '@/lib/portal/types';
import { CATEGORY_LABELS } from '@/lib/portal/types';
import type { RankedFix } from '@/lib/portal/score';
import { Delta, SourceTag, StatusChip, formatDate } from './ui';

export function MetricTiles({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {metrics.map((m) => (
        <div key={m.id} className="portal-card p-4">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm text-portal-muted">{m.label}</p>
            <SourceTag source={m.source} />
          </div>
          <p className="portal-display portal-num mt-2 text-5xl">
            {m.value ?? '—'}
            {m.unit && <span className="ml-1 text-base font-normal text-portal-muted">{m.unit}</span>}
          </p>
          <div className="mt-1">
            <Delta value={m.value} previous={m.previous} higherIsBetter={m.higherIsBetter ?? true} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Position({ value, previous }: { value: number | null; previous?: number | null }) {
  if (value == null) return <span className="text-portal-muted">Not in top 3</span>;
  const moved = previous != null && previous !== value ? previous - value : 0;
  return (
    <span className="portal-num font-medium">
      #{value}
      {moved !== 0 && <span className={`ml-1 text-xs ${moved > 0 ? 'text-portal-good' : 'text-portal-bad'}`}>{moved > 0 ? `▲${moved}` : `▼${-moved}`}</span>}
    </span>
  );
}

export function RankingsTable({ rows, checkedFrom, showOrganic = true }: { rows: RankingRow[]; checkedFrom: string; showOrganic?: boolean }) {
  return (
    <div>
      <div className="-mx-2 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-portal-muted">
            <tr className="border-b border-portal-line">
              <th className="px-2 py-2 font-medium">Search</th>
              <th className="px-2 py-2 font-medium">Google Maps</th>
              {showOrganic && <th className="px-2 py-2 font-medium">Website</th>}
              <th className="px-2 py-2 font-medium">Who is #1</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.query} className="border-b border-portal-line last:border-0">
                <td className="px-2 py-2.5">&ldquo;{r.query}&rdquo;</td>
                <td className="px-2 py-2.5">
                  <Position value={r.mapPack} previous={r.previousMapPack} />
                </td>
                {showOrganic && <td className="px-2 py-2.5">{r.organic == null ? <span className="text-portal-muted">Not on page 1</span> : <span className="portal-num">#{r.organic}</span>}</td>}
                <td className="px-2 py-2.5 text-portal-muted">{r.leader}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-portal-muted">Checked from {checkedFrom}. Map results depend on where the searcher is.</p>
    </div>
  );
}

export function ReviewsCard({ reviews }: { reviews: ReviewSummary }) {
  const newReviews = reviews.previousCount != null ? reviews.count - reviews.previousCount : null;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-2">
        <div>
          <p className="portal-display portal-num text-5xl">
            {reviews.rating.toFixed(1)} <span className="text-lg text-portal-warn" aria-hidden>★</span>
          </p>
          <p className="text-sm text-portal-muted">Google rating</p>
        </div>
        <div>
          <p className="portal-display portal-num text-5xl">{reviews.count}</p>
          <p className="text-sm text-portal-muted">{newReviews != null ? `reviews (${newReviews >= 0 ? '+' : ''}${newReviews} this month)` : 'reviews'}</p>
        </div>
        {reviews.repliedShare != null && (
          <div>
            <p className="portal-display portal-num text-5xl">{Math.round(reviews.repliedShare * 100)}%</p>
            <p className="text-sm text-portal-muted">replied to</p>
          </div>
        )}
        <SourceTag source={reviews.source} />
      </div>
      <div className="grid gap-4">
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-portal-muted">Customers love</p>
          <ul className="flex flex-wrap gap-1.5">
            {reviews.praise.map((p) => (
              <li key={p} className="portal-tint-good px-2.5 py-1 text-xs">
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-portal-muted">Watch out for</p>
          <ul className="flex flex-wrap gap-1.5">
            {reviews.complaints.map((p) => (
              <li key={p} className="rounded-full bg-portal-sunken px-2.5 py-1 text-xs">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function WorkList({ items, empty }: { items: WorkItem[]; empty: string }) {
  if (!items.length) return <p className="text-sm text-portal-muted">{empty}</p>;
  return (
    <ol className="space-y-3">
      {items.map((w, i) => (
        <li key={i} className="flex gap-3">
          <span className="portal-num w-14 shrink-0 pt-0.5 text-xs text-portal-muted">{formatDate(w.date)}</span>
          <div>
            <p className="text-sm font-medium">{w.title}</p>
            {w.detail && <p className="text-sm text-portal-muted">{w.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

const OWNER_LABEL = { vera: 'Vera', client: 'Client', both: 'Vera + client' } as const;

export function FixesTable({ fixes }: { fixes: RankedFix[] }) {
  return (
    <div className="-mx-2 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-xs text-portal-muted">
          <tr className="border-b border-portal-line">
            <th className="px-2 py-2 font-medium">#</th>
            <th className="px-2 py-2 font-medium">Fix</th>
            <th className="px-2 py-2 text-right font-medium" title="Vera Score points gained when fixed">
              Impact
            </th>
            <th className="px-2 py-2 text-right font-medium">Effort</th>
            <th className="px-2 py-2 text-right font-medium" title="Impact per hour; the list is sorted by this">
              Pts / hr
            </th>
            <th className="px-2 py-2 font-medium">Owner</th>
          </tr>
        </thead>
        <tbody>
          {fixes.map((f, i) => (
            <tr key={f.check.id} className="border-b border-portal-line align-top last:border-0">
              <td className="portal-num px-2 py-2.5 text-portal-muted">{i + 1}</td>
              <td className="px-2 py-2.5">
                <p className="font-medium">{f.check.fix ?? f.check.label}</p>
                <p className="text-xs text-portal-muted">
                  {CATEGORY_LABELS[f.check.category]} · <StatusChip status={f.check.status} />
                  {f.check.blockedBy && <span className="text-portal-warn"> · Waiting on: {f.check.blockedBy}</span>}
                </p>
              </td>
              <td className="portal-num px-2 py-2.5 text-right font-medium">+{f.impact.toFixed(1)}</td>
              <td className="portal-num px-2 py-2.5 text-right">{formatHours(f.effortHours)}</td>
              <td className="portal-num px-2 py-2.5 text-right text-portal-muted">{f.priority.toFixed(1)}</td>
              <td className="whitespace-nowrap px-2 py-2.5">{OWNER_LABEL[f.check.owner ?? 'vera']}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function formatHours(h: number) {
  return h < 1 ? `${Math.round(h * 60)} min` : `${h} hr`;
}

export function ChecksTable({ checks }: { checks: ScoreCheck[] }) {
  const total = checks.reduce((s, c) => s + c.weight, 0);
  return (
    <div className="-mx-2 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-xs text-portal-muted">
          <tr className="border-b border-portal-line">
            <th className="px-2 py-2 font-medium">Check</th>
            <th className="px-2 py-2 font-medium">Status</th>
            <th className="px-2 py-2 text-right font-medium">Worth</th>
            <th className="px-2 py-2 font-medium">Finding</th>
          </tr>
        </thead>
        <tbody>
          {checks.map((c) => (
            <tr key={c.id} className="border-b border-portal-line align-top last:border-0">
              <td className="px-2 py-2.5">
                <p>{c.label}</p>
                <p className="text-xs text-portal-muted">{CATEGORY_LABELS[c.category]}</p>
              </td>
              <td className="px-2 py-2.5">
                <StatusChip status={c.status} />
                {c.baselineStatus && c.baselineStatus !== c.status && (
                  <p className="whitespace-nowrap text-[11px] text-portal-muted">
                    was <StatusChip status={c.baselineStatus} />
                  </p>
                )}
              </td>
              <td className="portal-num px-2 py-2.5 text-right text-portal-muted">{((c.weight / total) * 100).toFixed(1)}</td>
              <td className="px-2 py-2.5 text-portal-muted">{c.finding}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CompetitorsTable({ competitors, client }: { competitors: Competitor[]; client: { name: string; rating: number; reviews: number } }) {
  const rows = [...competitors, { name: client.name, rating: client.rating, reviews: client.reviews, category: '', note: 'This client' }].sort((a, b) => b.reviews - a.reviews);
  return (
    <div className="-mx-2 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-xs text-portal-muted">
          <tr className="border-b border-portal-line">
            <th className="px-2 py-2 font-medium">Business</th>
            <th className="px-2 py-2 text-right font-medium">Rating</th>
            <th className="px-2 py-2 text-right font-medium">Reviews</th>
            <th className="px-2 py-2 font-medium">Note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.name} className={`border-b border-portal-line last:border-0 ${c.note === 'This client' ? 'portal-tint-accent font-medium' : ''}`}>
              <td className="px-2 py-2.5">{c.name}</td>
              <td className="portal-num px-2 py-2.5 text-right">{c.rating.toFixed(1)}</td>
              <td className="portal-num px-2 py-2.5 text-right">{c.reviews.toLocaleString('en-US')}</td>
              <td className="px-2 py-2.5 text-portal-muted">{c.note ?? c.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const CONNECTION_STATUS = {
  connected: { label: 'Connected', cls: 'text-portal-good', icon: '✓' },
  not_connected: { label: 'Not connected', cls: 'text-portal-muted', icon: '○' },
  error: { label: 'Error', cls: 'text-portal-bad', icon: '!' },
  pending_approval: { label: 'Waiting on Google', cls: 'text-portal-warn', icon: '◐' },
} as const;

export function ConnectionsList({ connections }: { connections: Connection[] }) {
  return (
    <ul className="divide-y divide-portal-line">
      {connections.map((c) => {
        const s = CONNECTION_STATUS[c.status];
        return (
          <li key={c.id} className="flex items-start justify-between gap-3 py-2.5 text-sm first:pt-0 last:pb-0">
            <div>
              <p>{c.label}</p>
              {c.detail && <p className="text-xs text-portal-muted">{c.detail}</p>}
            </div>
            <span className={`whitespace-nowrap text-xs font-medium ${s.cls}`}>
              <span aria-hidden>{s.icon}</span> {s.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function SearchQueriesTable({ rows }: { rows: SearchQueryRow[] | null }) {
  if (!rows) return <p className="text-sm text-portal-muted">Shows once Search Console is connected.</p>;
  return (
    <table className="w-full text-left text-sm">
      <thead className="text-xs text-portal-muted">
        <tr className="border-b border-portal-line">
          <th className="py-2 font-medium">Query</th>
          <th className="py-2 text-right font-medium">Clicks</th>
          <th className="py-2 text-right font-medium">Impr.</th>
          <th className="py-2 text-right font-medium">Pos.</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.query} className="border-b border-portal-line last:border-0">
            <td className="py-2">{r.query}</td>
            <td className="portal-num py-2 text-right">{r.clicks}</td>
            <td className="portal-num py-2 text-right">{r.impressions}</td>
            <td className="portal-num py-2 text-right">{r.position.toFixed(1)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

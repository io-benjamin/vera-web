import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getViewer, listClients, type ClientView } from '@/lib/portal/data';
import { computeScore, rankFixes, scoreBand } from '@/lib/portal/score';
import { CLIENT_STATUS_LABELS, normalizeServices, SERVICE_AREAS } from '@/lib/portal/types';
import { PortalShell } from '../_components/shell';
import { formatDate, formatPeriod } from '../_components/ui';
import { importTacontigo } from './actions';
import { getOpenTaskCounts } from '@/lib/portal/activity';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Clients' };

const TONE = { good: 'text-portal-good', warn: 'text-portal-warn', bad: 'text-portal-bad' } as const;

function summarize(c: ClientView) {
  const hasAudit = c.checks.length > 0;
  const score = computeScore(c.checks);
  const start = c.scoreHistory[0]?.score ?? score;
  const fixes = rankFixes(c.checks);
  const waiting = fixes.filter((f) => f.check.blockedBy || f.check.owner === 'client').length;
  const bestMap = c.rankings
    .filter((r) => r.mapPack != null && r.query.toLowerCase() !== c.name.toLowerCase())
    .sort((a, b) => (a.mapPack ?? 9) - (b.mapPack ?? 9))[0];
  const connected = c.connections.filter((x) => x.status === 'connected').length;
  return { hasAudit, score, delta: score - start, fixes, waiting, bestMap, connected, status: c.status ?? 'active' };
}

export default async function TeamHome({ searchParams }: { searchParams: { error?: string } }) {
  const viewer = await getViewer();
  if (!viewer) redirect('/portal/login?next=/portal/team');
  if (viewer.role !== 'team') notFound();
  const clients = await listClients(viewer);
  const rows = clients.map((c) => ({ c, s: summarize(c) }));
  const audited = rows.filter((r) => r.s.hasAudit);
  const avg = audited.length ? Math.round(audited.reduce((t, r) => t + r.s.score, 0) / audited.length) : null;
  const openFixes = rows.reduce((t, r) => t + r.s.fixes.length, 0);
  const waiting = rows.reduce((t, r) => t + r.s.waiting, 0);
  const hasTacontigo = clients.some((c) => c.slug === 'tacontigo');
  const aiTasks = await getOpenTaskCounts(viewer);
  const aiOpen = Object.values(aiTasks).reduce((t, n) => t + n, 0);

  return (
    <PortalShell viewer={viewer} nav={[{ href: '/portal/team', label: 'All clients', active: true }, { href: '/portal/team/activity', label: 'AI activity' }]}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="portal-mono text-xs uppercase tracking-[0.08em] text-portal-muted">Owner dashboard</p>
          <h1 className="portal-display mt-2 text-6xl">Clients</h1>
        </div>
        <Link href="/portal/team/new" className="bg-portal-ink px-4 py-2.5 text-sm font-semibold text-portal-bg hover:bg-portal-accent">
          + Add client
        </Link>
      </div>

      {searchParams.error && <p className="mt-4 text-sm text-portal-bad">{searchParams.error}</p>}

      {aiOpen > 0 && (
        <Link href="/portal/team/activity" className="mt-6 flex flex-wrap items-center justify-between gap-3 border-l-4 border-portal-accent bg-portal-surface px-5 py-3 text-sm hover:bg-portal-sunken">
          <span>
            <strong>{aiOpen} AI {aiOpen === 1 ? 'task needs' : 'tasks need'} a person</strong>{' '}
            <span className="text-portal-muted">across {Object.keys(aiTasks).length} {Object.keys(aiTasks).length === 1 ? 'client' : 'clients'}: callbacks, approvals and errors.</span>
          </span>
          <span className="font-semibold underline">Open AI activity</span>
        </Link>
      )}

      <dl className="mt-8 grid grid-cols-2 border-y border-portal-line md:grid-cols-4">
        {[
          { label: 'Clients', value: String(clients.length), note: `${rows.filter((r) => r.s.status === 'active').length} active` },
          { label: 'Average score', value: avg == null ? '—' : String(avg), note: 'Out of 100' },
          { label: 'Open fixes', value: String(openFixes), note: 'Across all clients' },
          { label: 'Waiting on clients', value: String(waiting), note: 'Need access or info' },
        ].map((k, i) => (
          <div key={k.label} className={`px-1 py-5 md:px-5 ${i % 2 ? 'pl-5' : ''} ${i > 0 ? 'md:border-l md:border-portal-line' : ''}`}>
            <dt className="portal-mono text-[11px] uppercase tracking-[0.08em] text-portal-muted">{k.label}</dt>
            <dd className="portal-display portal-num mt-2 text-5xl">{k.value}</dd>
            <dd className="mt-1 text-xs text-portal-muted">{k.note}</dd>
          </div>
        ))}
      </dl>

      {viewer.mode === 'live' && !hasTacontigo && (
        <form action={importTacontigo} className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-dashed border-portal-ink bg-portal-surface px-5 py-4">
          <p className="text-sm">
            <strong>Tacontigo isn&apos;t in the portal yet.</strong> Add it with this week&apos;s audit, Google profile fixes and work log.
          </p>
          <button className="border-[1.5px] border-portal-ink px-4 py-2 text-sm font-semibold hover:bg-portal-sunken">Add Tacontigo</button>
        </form>
      )}

      {clients.length === 0 ? (
        <div className="mt-8 border border-portal-line bg-portal-surface px-6 py-12 text-center">
          <p className="portal-display text-3xl">No clients yet</p>
          <p className="mt-2 text-sm text-portal-muted">Add a business to start tracking it. You can invite the owner later.</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {rows.map(({ c, s }) => {
            const band = scoreBand(s.score);
            const next = c.workNext[0];
            return (
              <article key={c.slug} className="portal-card flex flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="portal-display truncate text-4xl">
                        <Link href={`/portal/team/${c.slug}`} className="hover:text-portal-accent">
                          {c.name}
                        </Link>
                      </h2>
                      <span
                        className={`portal-mono px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] ${
                          s.status === 'active' ? 'bg-portal-ink text-portal-bg' : s.status === 'onboarding' ? 'portal-tint-warn text-portal-warn' : 'bg-portal-sunken text-portal-muted'
                        }`}
                      >
                        {CLIENT_STATUS_LABELS[s.status]}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm text-portal-muted">
                      {[c.businessType, c.location, c.plan].filter(Boolean).join(' · ')}
                    </p>
                    <p className="mt-2 flex flex-wrap gap-1.5">
                      {SERVICE_AREAS.filter((a) => normalizeServices(c.services).includes(a.id)).map((a) => (
                        <span key={a.id} className="portal-mono border border-portal-line px-1.5 py-0.5 text-[10px] uppercase tracking-[0.06em] text-portal-muted">
                          {a.label}
                        </span>
                      ))}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="portal-display portal-num text-5xl">{s.hasAudit ? s.score : '—'}</p>
                    <p className={`text-xs font-medium ${s.hasAudit ? TONE[band.tone] : 'text-portal-muted'}`}>
                      {s.hasAudit ? (
                        <>
                          {band.label}
                          {s.delta !== 0 && ` · ${s.delta > 0 ? '▲' : '▼'} ${Math.abs(s.delta)}`}
                        </>
                      ) : (
                        'Audit pending'
                      )}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-3 gap-px border border-portal-line bg-portal-line text-sm">
                  <div className="bg-portal-surface px-3 py-3">
                    <dt className="text-xs text-portal-muted">Reviews</dt>
                    <dd className="portal-num mt-1 font-semibold">{c.reviews.count ? `${c.reviews.rating.toFixed(1)}★ · ${c.reviews.count}` : '—'}</dd>
                  </div>
                  <div className="bg-portal-surface px-3 py-3">
                    <dt className="text-xs text-portal-muted">Best map spot</dt>
                    <dd className="mt-1 truncate font-semibold" title={s.bestMap?.query}>
                      {s.bestMap ? `#${s.bestMap.mapPack} ${s.bestMap.query}` : '—'}
                    </dd>
                  </div>
                  <div className="bg-portal-surface px-3 py-3">
                    <dt className="text-xs text-portal-muted">Open fixes</dt>
                    <dd className="portal-num mt-1 font-semibold">
                      {s.fixes.length}
                      {s.waiting > 0 && <span className="font-normal text-portal-warn"> · {s.waiting} waiting</span>}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 space-y-2 text-sm">
                  <p>
                    <span className="text-portal-muted">Next up: </span>
                    {next ? (
                      <>
                        {next.title} <span className="text-portal-muted">· {formatDate(next.date)}</span>
                      </>
                    ) : (
                      <span className="text-portal-muted">Nothing planned</span>
                    )}
                  </p>
                  <p>
                    <span className="text-portal-muted">Last report: </span>
                    {formatPeriod(c.period)} <span className="text-portal-muted">· updated {formatDate(c.updatedAt)}</span>
                  </p>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="text-portal-muted">Connected:</span>
                    {c.connections.map((x) => (
                      <span key={x.id} className="inline-flex items-center gap-1.5 text-xs" title={x.detail}>
                        <span aria-hidden className={`inline-block h-2 w-2 rounded-full ${x.status === 'connected' ? 'bg-portal-good' : 'bg-portal-line'}`} />
                        <span className={x.status === 'connected' ? '' : 'text-portal-muted'}>{x.label.replace('Google ', '')}</span>
                      </span>
                    ))}
                  </p>
                </div>

                <div className="mt-auto flex gap-3 pt-6 text-sm">
                  <Link href={`/portal/team/${c.slug}`} className="bg-portal-ink px-4 py-2 font-semibold text-portal-bg hover:bg-portal-accent">
                    Open
                  </Link>
                  <Link href={`/portal/${c.slug}`} className="border-[1.5px] border-portal-ink px-4 py-2 hover:bg-portal-sunken">
                    See what they see
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </PortalShell>
  );
}

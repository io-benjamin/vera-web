import { notFound, redirect } from 'next/navigation';
import { getTeamSnapshot, getViewer } from '@/lib/portal/data';
import { computeScore, rankFixes, scoreByCategory, scoreTrend } from '@/lib/portal/score';
import { PortalShell } from '../../_components/shell';
import { Card, formatDate, formatPeriod } from '../../_components/ui';
import { CategoryBars, ScoreHero, ScoreTrend } from '../../_components/score';
import { ChecksTable, CompetitorsTable, ConnectionsList, FixesTable, RankingsTable, SearchQueriesTable, WorkList } from '../../_components/sections';

export const dynamic = 'force-dynamic';

// Internal view: what to fix next, ranked by how much it moves the score per hour.
export default async function TeamClientPage({ params }: { params: { client: string } }) {
  const viewer = await getViewer();
  if (!viewer) redirect(`/portal/login?next=/portal/team/${params.client}`);
  if (viewer.role !== 'team') notFound();
  const data = await getTeamSnapshot(viewer, params.client);
  if (!data) notFound();

  const trend = scoreTrend(data.scoreHistory, data.checks, data.updatedAt);
  const fixes = rankFixes(data.checks);
  const potential = Math.min(100, computeScore(data.checks) + fixes.slice(0, 5).reduce((s, f) => s + f.impact, 0));
  const blocked = fixes.filter((f) => f.check.blockedBy);

  return (
    <PortalShell
      viewer={viewer}
      nav={[
        { href: '/portal/team', label: 'All clients' },
        { href: `/portal/team/${data.slug}`, label: 'Team view', active: true },
        { href: `/portal/${data.slug}`, label: 'Client view' },
      ]}
    >
      <p className="portal-mono text-xs uppercase tracking-[0.08em] text-portal-muted">
        Team view · {formatPeriod(data.period)} · updated {formatDate(data.updatedAt)}
      </p>
      <h1 className="portal-display mt-2 text-6xl sm:text-7xl">{data.name}</h1>
      <p className="mt-1 text-portal-muted">
        {data.businessType} · {data.location} · {data.plan} ·{' '}
        <a href={data.website} className="underline" target="_blank" rel="noreferrer">
          {data.website.replace(/^https?:\/\//, '')}
        </a>
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Vera Score">
          <ScoreHero trend={trend} />
          <p className="mt-3 text-sm">
            The top 5 fixes below would take it to about <strong className="portal-num">{Math.round(potential)}</strong>.
          </p>
        </Card>
        <Card title="Score by area">
          <CategoryBars categories={scoreByCategory(data.checks)} />
        </Card>
        <Card title="Trend">
          <ScoreTrend trend={trend} />
        </Card>
      </div>

      <div className="mt-6">
        <Card
          title="Fixes ranked by impact"
          aside={<span className="text-xs text-portal-muted">{fixes.length} open · sorted by score points per hour</span>}
        >
          {blocked.length > 0 && (
            <p className="portal-tint-warn mb-4 px-3 py-2 text-sm">
              {blocked.length} fixes are waiting on something: {Array.from(new Set(blocked.map((f) => f.check.blockedBy))).join('; ')}.
            </p>
          )}
          <FixesTable fixes={fixes} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Rankings">
          <RankingsTable rows={data.rankings} checkedFrom={data.rankingsCheckedFrom} />
        </Card>
        <Card title="Competitors">
          <CompetitorsTable competitors={data.competitors} client={{ name: data.name, rating: data.reviews.rating, reviews: data.reviews.count }} />
        </Card>
      </div>

      <div className="mt-6">
        <Card title="Every check">
          <ChecksTable checks={data.checks} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Search Console queries">
          <SearchQueriesTable rows={data.searchQueries} />
        </Card>
        <Card title="Connections">
          <ConnectionsList connections={data.connections} />
        </Card>
        <Card title="Notes (team only)">
          <ul className="list-disc space-y-2 pl-5 text-sm">
            {data.notes.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card title="Logged this month (client sees this)">
          <WorkList items={data.workDone} empty="Nothing logged yet." />
        </Card>
        <Card title="Planned (client sees this)">
          <WorkList items={data.workNext} empty="Nothing planned yet." />
        </Card>
      </div>
    </PortalShell>
  );
}

import { notFound, redirect } from 'next/navigation';
import { getClientView, getViewer } from '@/lib/portal/data';
import { scoreTrend } from '@/lib/portal/score';
import { PortalShell } from '../_components/shell';
import { Card, formatDate, formatPeriod } from '../_components/ui';
import { ScoreHero, ScoreTrend } from '../_components/score';
import { ConnectionsList, MetricTiles, RankingsTable, ReviewsCard, WorkList } from '../_components/sections';
import { AreaNav, AreaSection, BusyworkPanel, NumbersPanel } from '../_components/areas';
import { normalizeServices } from '@/lib/portal/types';
import { getClientActivity } from '@/lib/portal/activity';
import { NeedsYouList, RunList } from '../_components/activity';

export const dynamic = 'force-dynamic';

// The client's own dashboard. It replaces the monthly PDF report.
export default async function ClientDashboard({ params, searchParams }: { params: { client: string }; searchParams: { notice?: string } }) {
  const viewer = await getViewer();
  if (!viewer) redirect(`/portal/login?next=/portal/${params.client}`);
  const data = await getClientView(viewer, params.client);
  if (!data) notFound();

  const trend = scoreTrend(data.scoreHistory, data.checks, data.updatedAt);
  const services = normalizeServices(data.services);
  const multi = services.length > 1;
  const activity = services.includes('busywork') ? await getClientActivity(viewer, data.slug) : null;
  const nav =
    viewer.role === 'team'
      ? [
          { href: `/portal/${data.slug}`, label: 'Client view', active: true },
          { href: `/portal/team/${data.slug}`, label: 'Team view' },
        ]
      : undefined;

  return (
    <PortalShell viewer={viewer} nav={nav}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="portal-mono text-xs uppercase tracking-[0.08em] text-portal-muted">
            {formatPeriod(data.period)} report · updated {formatDate(data.updatedAt)}
          </p>
          <h1 className="portal-display mt-2 text-6xl sm:text-7xl">{data.name}</h1>
          <p className="mt-1 text-portal-muted">
            {data.businessType} · {data.location} · {data.plan}
          </p>
        </div>
      </div>

      <p className="mt-6 border-l-4 border-portal-accent bg-portal-surface px-5 py-4 text-lg leading-relaxed">{data.takeaway}</p>

      <AreaNav services={services} />

      {services.includes('customers') && (
        <AreaSection id="customers" showHeading={multi}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="space-y-6">
              <Card title="Vera Score">
                {data.checks.length === 0 ? (
                  <p className="portal-display text-4xl">Coming soon</p>
                ) : (
                  <>
                    <ScoreHero trend={trend} />
                    <div className="mt-6">
                      <ScoreTrend trend={trend} />
                    </div>
                  </>
                )}
                <p className="mt-2 text-xs text-portal-muted">
                  How complete your local search setup is, from 0 to 100: your Google profile, reviews, listings, website and social pages.
                </p>
              </Card>
              <Card title="Reviews">
                <ReviewsCard reviews={data.reviews} />
              </Card>
            </div>
            <div className="space-y-6">
              <Card title="This month on Google">
                <MetricTiles metrics={data.metrics} />
              </Card>
              <Card title="Where you show up on Google Maps">
                <RankingsTable rows={data.rankings} checkedFrom={data.rankingsCheckedFrom} showOrganic={false} />
              </Card>
            </div>
          </div>
        </AreaSection>
      )}

      {services.includes('busywork') && (
        <AreaSection id="busywork" showHeading={multi}>
          {activity && activity.tasks.length > 0 && (
            <div className="mb-6">
              <Card title={`Needs you · ${activity.tasks.length}`}>
                {searchParams.notice === 'demo' && <p className="mb-3 text-sm text-portal-warn">Demo mode: nothing is saved.</p>}
                <NeedsYouList tasks={activity.tasks} back={`/portal/${data.slug}`} />
              </Card>
            </div>
          )}
          <BusyworkPanel automations={activity?.automations ?? data.automations ?? []} />
          {activity?.ready && (activity.runs.length > 0 || activity.automations) && (
            <div className="mt-6">
              <Card title="Recent activity" aside={<span className="text-xs text-portal-muted">Every job, step by step. Open one to see the conversation.</span>}>
                <RunList runs={activity.runs} />
              </Card>
            </div>
          )}
        </AreaSection>
      )}

      {services.includes('numbers') && (
        <AreaSection id="numbers" showHeading={multi}>
          <NumbersPanel weekly={data.weekly} tools={data.businessTools ?? []} />
        </AreaSection>
      )}

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card title="What we did this month">
          <WorkList items={data.workDone} empty="Nothing logged yet this month." />
        </Card>
        <Card title="Coming up next">
          <WorkList items={data.workNext} empty="We'll add next month's plan here." />
        </Card>
      </div>

      <div className="mt-6">
        <Card title="Connected accounts">
          <ConnectionsList connections={data.connections} />
        </Card>
      </div>
    </PortalShell>
  );
}

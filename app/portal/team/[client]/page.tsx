import { notFound, redirect } from 'next/navigation';
import { describeUsers, hasAdminKey } from '@/lib/portal/admin';
import { getClientMemberIds, getTeamSnapshot, getViewer } from '@/lib/portal/data';
import { InviteForm, ServicesForm } from '../forms';
import { AutomationForm, NewKeyForm } from '../ai-forms';
import { getClientActivity, getClientAiSetup } from '@/lib/portal/activity';
import { revokeIngestKey } from '../../ai-actions';
import Link from 'next/link';
import { BusyworkPanel, NumbersPanel } from '../../_components/areas';
import { normalizeServices, SERVICE_AREAS } from '@/lib/portal/types';
import { computeScore, rankFixes, scoreByCategory, scoreTrend } from '@/lib/portal/score';
import { PortalShell } from '../../_components/shell';
import { Card, formatDate, formatPeriod } from '../../_components/ui';
import { CategoryBars, ScoreHero, ScoreTrend } from '../../_components/score';
import { ChecksTable, CompetitorsTable, ConnectionsList, FixesTable, RankingsTable, SearchQueriesTable, WorkList } from '../../_components/sections';

export const dynamic = 'force-dynamic';

// Internal view: what to fix next, ranked by how much it moves the score per hour.
export default async function TeamClientPage({ params, searchParams }: { params: { client: string }; searchParams: { added?: string } }) {
  const viewer = await getViewer();
  if (!viewer) redirect(`/portal/login?next=/portal/team/${params.client}`);
  if (viewer.role !== 'team') notFound();
  const data = await getTeamSnapshot(viewer, params.client);
  if (!data) notFound();

  const trend = scoreTrend(data.scoreHistory, data.checks, data.updatedAt);
  const fixes = rankFixes(data.checks);
  const potential = Math.min(100, computeScore(data.checks) + fixes.slice(0, 5).reduce((s, f) => s + f.impact, 0));
  const blocked = fixes.filter((f) => f.check.blockedBy);
  const hasAudit = data.checks.length > 0;
  const adminKey = hasAdminKey();
  const memberIds = await getClientMemberIds(viewer, data.slug);
  const members = adminKey && memberIds.length ? await describeUsers(memberIds) : [];
  const services = normalizeServices(data.services);
  const [ai, activity] = services.includes('busywork')
    ? await Promise.all([getClientAiSetup(viewer, data.slug), getClientActivity(viewer, data.slug)])
    : [null, null];

  return (
    <PortalShell
      viewer={viewer}
      nav={[
        { href: '/portal/team', label: 'All clients' },
        { href: '/portal/team/activity', label: 'AI activity' },
        { href: `/portal/team/${data.slug}`, label: 'Team view', active: true },
        { href: `/portal/${data.slug}`, label: 'Client view' },
      ]}
    >
      <p className="portal-mono text-xs uppercase tracking-[0.08em] text-portal-muted">
        Team view · {formatPeriod(data.period)} · updated {formatDate(data.updatedAt)}
      </p>
      <h1 className="portal-display mt-2 text-6xl sm:text-7xl">{data.name}</h1>
      <p className="mt-1 text-portal-muted">
        {[data.businessType, data.location, data.plan, data.phone].filter(Boolean).join(' · ')}
        {data.website && (
          <>
            {' · '}
            <a href={data.website} className="underline" target="_blank" rel="noreferrer">
              {data.website.replace(/^https?:\/\//, '')}
            </a>
          </>
        )}
      </p>

      {searchParams.added && (
        <p className="mt-6 border-l-4 border-portal-accent bg-portal-surface px-5 py-3 text-sm">
          {data.name} is added. Run the audit to fill in the score, then invite the owner below when you want them to see it.
        </p>
      )}

      <div className="mt-6">
        <Card title="Client logins" aside={<span className="text-xs text-portal-muted">They see the client view only</span>}>
          {viewer.mode !== 'live' ? (
            <p className="text-sm text-portal-muted">Invites work on the live portal, not in demo mode.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="text-sm">
                {memberIds.length === 0 ? (
                  <p className="text-portal-muted">Nobody from {data.name} has a login yet.</p>
                ) : members.length ? (
                  <ul className="space-y-2">
                    {members.map((m) => (
                      <li key={m.id} className="flex justify-between gap-3 border-b border-portal-line pb-2 last:border-0">
                        <span>{m.email}</span>
                        <span className="text-xs text-portal-muted">
                          {m.lastSignIn ? `Last in ${formatDate(m.lastSignIn.slice(0, 10))}` : m.invitedAt ? `Invited ${formatDate(m.invitedAt.slice(0, 10))}` : 'Never signed in'}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>{memberIds.length} login{memberIds.length > 1 ? 's' : ''}.</p>
                )}
              </div>
              <InviteForm
                slug={data.slug}
                defaultEmail={data.contactEmail}
                disabledReason={adminKey ? 'They get an email to choose a password, then land on their dashboard.' : 'Invites need one more setting in Vercel (SUPABASE_SERVICE_ROLE_KEY).'}
              />
            </div>
          )}
        </Card>
      </div>

      <div className="mt-6">
        <Card title="What they pay for" aside={<span className="text-xs text-portal-muted">Their dashboard shows only these</span>}>
          <ServicesForm
            slug={data.slug}
            services={services}
            disabledReason={viewer.mode !== 'live' ? 'Saving works on the live portal, not in demo mode.' : undefined}
          />
        </Card>
      </div>

      {!hasAudit ? (
        <div className="mt-6">
          <Card title="Vera Score">
            <p className="portal-display text-4xl">Audit pending</p>
            <p className="mt-2 text-sm text-portal-muted">The score, fixes and rankings fill in once the first audit is saved.</p>
          </Card>
        </div>
      ) : (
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
      )}

      {hasAudit && (
      <>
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

      </>
      )}

      {services.includes('busywork') && (
        <div className="mt-10">
          <h2 className="portal-display mb-4 text-3xl">{SERVICE_AREAS[1].label}</h2>
          <BusyworkPanel automations={activity?.automations ?? data.automations ?? []} />
          {ai && (
            <div id="ai" className="mt-6 scroll-mt-6">
              <Card
                title="AI automations (team only)"
                aside={
                  <Link href={`/portal/team/activity?client=${data.slug}`} className="text-xs underline">
                    Full activity log{ai.openTasks ? ` · ${ai.openTasks} open` : ''}
                  </Link>
                }
              >
                {!ai.ready ? (
                  <p className="text-sm text-portal-warn">
                    Run <code className="portal-mono">supabase/ai-activity-migration.sql</code> in Supabase to turn on the activity log.
                  </p>
                ) : (
                  <div className="space-y-6">
                    <div className="space-y-5 divide-y divide-portal-line">
                      {ai.automations.map((a) => (
                        <div key={a.id} className="pt-5 first:pt-0">
                          <AutomationForm slug={data.slug} automation={a} disabled={viewer.mode !== 'live'} />
                        </div>
                      ))}
                    </div>
                    <details className="border-t border-portal-line pt-4">
                      <summary className="cursor-pointer text-sm font-semibold">+ Add an automation</summary>
                      <p className="mb-3 mt-1 text-xs text-portal-muted">Optional: automations also appear on their own the first time they post an event.</p>
                      <AutomationForm slug={data.slug} disabled={viewer.mode !== 'live'} />
                    </details>
                    <div className="border-t border-portal-line pt-4">
                      <h3 className="portal-mono mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-portal-muted">Keys for posting events</h3>
                      <p className="mb-3 text-sm text-portal-muted">
                        Automations send each step to <code className="portal-mono">POST /api/ai/events</code> with <code className="portal-mono">Authorization: Bearer &lt;key&gt;</code>. A key can only write to {data.name}.
                      </p>
                      {ai.keys.length > 0 && (
                        <ul className="mb-4 divide-y divide-portal-line text-sm">
                          {ai.keys.map((k) => (
                            <li key={k.id} className="flex flex-wrap items-center justify-between gap-3 py-2">
                              <span>
                                {k.label} <span className="portal-mono text-xs text-portal-muted">{k.keyHint}…</span>
                              </span>
                              <span className="flex items-center gap-3 text-xs text-portal-muted">
                                {k.revokedAt ? 'Revoked' : k.lastUsedAt ? `Last used ${formatDate(k.lastUsedAt.slice(0, 10))}` : 'Never used'}
                                {!k.revokedAt && (
                                  <form action={revokeIngestKey}>
                                    <input type="hidden" name="slug" value={data.slug} />
                                    <input type="hidden" name="id" value={k.id} />
                                    <button className="text-portal-bad underline">Revoke</button>
                                  </form>
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <NewKeyForm slug={data.slug} disabledReason={viewer.mode !== 'live' ? 'Keys work on the live portal, not in demo mode.' : undefined} />
                    </div>
                  </div>
                )}
              </Card>
            </div>
          )}
        </div>
      )}

      {services.includes('numbers') && (
        <div className="mt-10">
          <h2 className="portal-display mb-4 text-3xl">{SERVICE_AREAS[2].label}</h2>
          <NumbersPanel weekly={data.weekly} tools={data.businessTools ?? []} />
        </div>
      )}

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

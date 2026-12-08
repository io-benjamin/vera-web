import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getAuditLog } from '@/lib/portal/activity';
import { getViewer } from '@/lib/portal/data';
import { PortalShell } from '../../_components/shell';
import { Card } from '../../_components/ui';
import { NeedsYouList, RunList } from '../../_components/activity';
import { label } from '../forms';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'AI activity' };

type Search = { client?: string; automation?: string; needs?: string; hidden?: string; before?: string; notice?: string };

// The audit log: every step every automation took, for every client.
export default async function TeamActivity({ searchParams }: { searchParams: Search }) {
  const viewer = await getViewer();
  if (!viewer) redirect('/portal/login?next=/portal/team/activity');
  if (viewer.role !== 'team') notFound();

  const filters = {
    client: searchParams.client || undefined,
    automation: searchParams.automation || undefined,
    needs: searchParams.needs === '1',
    hidden: searchParams.hidden === '0' ? false : undefined,
    before: searchParams.before && !Number.isNaN(Date.parse(searchParams.before)) ? searchParams.before : undefined,
  };
  const log = await getAuditLog(viewer, filters);
  const qs = new URLSearchParams(Object.entries(searchParams).filter(([k, v]) => v && k !== 'before' && k !== 'notice') as [string, string][]).toString();
  const back = `/portal/team/activity${qs ? `?${qs}` : ''}`;
  const forVera = log.tasks.filter((t) => t.assignee === 'vera');
  const forClients = log.tasks.filter((t) => t.assignee === 'client');
  const select = 'mt-1.5 w-full border-[1.5px] border-portal-ink bg-portal-surface px-2 py-2 text-sm text-portal-ink';

  return (
    <PortalShell
      viewer={viewer}
      nav={[
        { href: '/portal/team', label: 'All clients' },
        { href: '/portal/team/activity', label: 'AI activity', active: true },
      ]}
    >
      <p className="portal-mono text-xs uppercase tracking-[0.08em] text-portal-muted">Owner dashboard · audit log</p>
      <h1 className="portal-display mt-2 text-6xl">AI activity</h1>
      <p className="mt-2 max-w-2xl text-portal-muted">
        Every step every automation took, newest first. Clients see their own runs in their portal, without the steps marked hidden.
      </p>

      {!log.ready && (
        <p className="portal-tint-warn mt-6 px-5 py-4 text-sm text-portal-warn">
          The activity log isn&apos;t set up yet. Run <code className="portal-mono">supabase/ai-activity-migration.sql</code> once in the Supabase SQL editor.
        </p>
      )}
      {searchParams.notice === 'demo' && <p className="mt-4 text-sm text-portal-warn">Demo mode: nothing is saved.</p>}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card title={`For Vera · ${forVera.length}`} aside={<span className="text-xs text-portal-muted">Errors and fixes</span>}>
          <NeedsYouList tasks={forVera} back={back} team empty="Nothing for Vera to fix." />
        </Card>
        <Card title={`Waiting on clients · ${forClients.length}`} aside={<span className="text-xs text-portal-muted">They see these in their portal</span>}>
          <NeedsYouList tasks={forClients} back={back} team empty="No client has anything waiting." />
        </Card>
      </div>

      <form method="get" className="portal-noprint mt-8 grid items-end gap-4 border-y border-portal-line py-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto_auto]">
        <div>
          <label htmlFor="client" className={label}>Client</label>
          <select id="client" name="client" defaultValue={filters.client ?? ''} className={select}>
            <option value="">All clients</option>
            {log.clients.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="automation" className={label}>Automation</label>
          <select id="automation" name="automation" defaultValue={filters.automation ?? ''} className={select}>
            <option value="">All automations</option>
            {Array.from(new Map(log.automations.map((a) => [a.slug, a])).values()).map((a) => (
              <option key={a.slug} value={a.slug}>{a.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="hidden" className={label}>Steps</label>
          <select id="hidden" name="hidden" defaultValue={searchParams.hidden ?? ''} className={select}>
            <option value="">Everything</option>
            <option value="0">Only what the client sees</option>
          </select>
        </div>
        <label className="flex min-h-[40px] items-center gap-2 text-sm">
          <input type="checkbox" name="needs" value="1" defaultChecked={filters.needs} className="h-4 w-4 accent-[var(--portal-accent)]" />
          Needed a person or failed
        </label>
        <button className="min-h-[40px] bg-portal-ink px-4 py-2 text-sm font-semibold text-portal-bg hover:bg-portal-accent">Filter</button>
      </form>

      <div className="mt-6">
        <Card title="Runs" aside={<span className="text-xs text-portal-muted">{log.runs.length} shown · open one for every step</span>}>
          <RunList runs={log.runs} team empty="No runs match. Once an automation posts to /api/ai/events, its steps show here." />
        </Card>
        {log.olderThan && (
          <p className="mt-4 text-sm">
            <Link className="underline" href={`/portal/team/activity?${new URLSearchParams({ ...Object.fromEntries(new URLSearchParams(qs)), before: log.olderThan })}`}>
              Older runs
            </Link>
          </p>
        )}
      </div>
    </PortalShell>
  );
}

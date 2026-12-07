import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getViewer, listClients } from '@/lib/portal/data';
import { computeScore, rankFixes } from '@/lib/portal/score';
import { PortalShell } from '../_components/shell';
import { Card, formatDate } from '../_components/ui';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Clients' };

export default async function TeamHome() {
  const viewer = await getViewer();
  if (!viewer) redirect('/portal/login?next=/portal/team');
  if (viewer.role !== 'team') notFound();
  const clients = await listClients(viewer);

  return (
    <PortalShell viewer={viewer} nav={[{ href: '/portal/team', label: 'All clients', active: true }]}>
      <h1 className="portal-display text-6xl">Clients</h1>
      <div className="mt-6">
        <Card>
          {clients.length === 0 ? (
            <p className="text-sm text-portal-muted">No clients yet. Add one in Supabase (see supabase/portal-migration.sql).</p>
          ) : (
            <div className="-mx-2 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-portal-muted">
                  <tr className="border-b border-portal-line">
                    <th className="px-2 py-2 font-medium">Client</th>
                    <th className="px-2 py-2 text-right font-medium">Score</th>
                    <th className="px-2 py-2 text-right font-medium">Since start</th>
                    <th className="px-2 py-2 text-right font-medium">Open fixes</th>
                    <th className="px-2 py-2 font-medium">Top fix</th>
                    <th className="px-2 py-2 font-medium">Updated</th>
                    <th className="px-2 py-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map((c) => {
                    const score = computeScore(c.checks);
                    const start = c.scoreHistory[0]?.score ?? score;
                    const fixes = rankFixes(c.checks);
                    return (
                      <tr key={c.slug} className="border-b border-portal-line align-top last:border-0">
                        <td className="px-2 py-3">
                          <Link href={`/portal/team/${c.slug}`} className="font-semibold underline-offset-2 hover:underline">
                            {c.name}
                          </Link>
                          <p className="text-xs text-portal-muted">
                            {c.location} · {c.plan}
                          </p>
                        </td>
                        <td className="portal-display portal-num px-2 py-3 text-right text-3xl">{score}</td>
                        <td className={`portal-num px-2 py-3 text-right ${score >= start ? 'text-portal-good' : 'text-portal-bad'}`}>
                          {score >= start ? '▲' : '▼'} {Math.abs(score - start)}
                        </td>
                        <td className="portal-num px-2 py-3 text-right">{fixes.length}</td>
                        <td className="px-2 py-3">{fixes[0]?.check.fix ?? '—'}</td>
                        <td className="whitespace-nowrap px-2 py-3 text-portal-muted">{formatDate(c.updatedAt)}</td>
                        <td className="whitespace-nowrap px-2 py-3 text-right">
                          <Link href={`/portal/${c.slug}`} className="text-xs underline">
                            Client view
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </PortalShell>
  );
}

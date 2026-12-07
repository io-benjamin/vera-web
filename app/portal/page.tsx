import { redirect } from 'next/navigation';
import { getViewer, listClients } from '@/lib/portal/data';
import { PortalShell } from './_components/shell';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function PortalHome() {
  const viewer = await getViewer();
  if (!viewer) redirect('/portal/login');
  if (viewer.role === 'team') redirect('/portal/team');
  if (viewer.clientSlugs.length === 1) redirect(`/portal/${viewer.clientSlugs[0]}`);

  const clients = await listClients(viewer);
  return (
    <PortalShell viewer={viewer}>
      <h1 className="portal-display text-5xl">Your businesses</h1>
      {clients.length === 0 ? (
        <p className="mt-4 text-portal-muted">Your account isn&rsquo;t linked to a business yet. Email hello@tryvera.dev and we&rsquo;ll set it up.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {clients.map((c) => (
            <li key={c.slug}>
              <Link href={`/portal/${c.slug}`} className="portal-card block p-5 hover:bg-portal-sunken">
                <p className="text-lg font-semibold">{c.name}</p>
                <p className="text-sm text-portal-muted">{c.location}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PortalShell>
  );
}

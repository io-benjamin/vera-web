import { notFound, redirect } from 'next/navigation';
import { getViewer } from '@/lib/portal/data';
import { PortalShell } from '../../_components/shell';
import { AddClientForm } from '../forms';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Add client' };

export default async function NewClientPage() {
  const viewer = await getViewer();
  if (!viewer) redirect('/portal/login?next=/portal/team/new');
  if (viewer.role !== 'team') notFound();
  return (
    <PortalShell
      viewer={viewer}
      nav={[
        { href: '/portal/team', label: 'All clients' },
        { href: '/portal/team/new', label: 'Add client', active: true },
      ]}
    >
      <div className="max-w-2xl">
        <p className="portal-mono text-xs uppercase tracking-[0.08em] text-portal-muted">New client</p>
        <h1 className="portal-display mt-2 text-6xl">Add a client</h1>
        <p className="mt-3 text-portal-muted">
          This sets up their dashboard so you can track the work. It doesn&apos;t email anyone. Invite the owner from their page when you&apos;re ready.
        </p>
        <div className="mt-10">
          <AddClientForm />
        </div>
      </div>
    </PortalShell>
  );
}

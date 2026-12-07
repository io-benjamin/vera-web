import Link from 'next/link';
import type { Viewer } from '@/lib/portal/data';

export function PortalShell({
  viewer,
  nav,
  children,
}: {
  viewer: Viewer;
  nav?: { href: string; label: string; active?: boolean }[];
  children: React.ReactNode;
}) {
  return (
    <div>
      {viewer.mode === 'demo' && (
        <div className="portal-noprint portal-tint-warn px-4 py-2 text-center text-xs text-portal-warn">
          Demo mode: sample data and no login. Connect Supabase to turn on client accounts.
        </div>
      )}
      <header className="border-b-[1.5px] border-portal-ink bg-portal-bg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-6">
            <Link href="/portal" className="flex items-baseline gap-2">
              <span className="portal-display text-3xl">Vera</span> <span className="portal-mono text-xs uppercase tracking-[0.08em] text-portal-muted">Client portal</span>
            </Link>
            {nav && (
              <nav className="portal-noprint flex gap-1 text-sm">
                {nav.map((n) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={`whitespace-nowrap px-3 py-1.5 ${n.active ? 'bg-portal-ink text-portal-bg font-medium' : 'text-portal-muted hover:text-portal-ink'}`}
                  >
                    {n.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>
          {viewer.mode === 'live' && (
            <form action="/portal/auth/signout" method="post" className="portal-noprint flex items-center gap-3 text-sm">
              <span className="hidden text-portal-muted sm:inline">{viewer.email}</span>
              <button className="border-[1.5px] border-portal-ink px-3 py-1.5 hover:bg-portal-sunken">Sign out</button>
            </form>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}

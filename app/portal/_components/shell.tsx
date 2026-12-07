import Link from 'next/link';
import Logo from '@/components/Logo';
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
      <header className="border-b border-portal-line bg-portal-bg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div className="flex items-center gap-6">
            <Link href="/portal" className="flex items-center gap-3" aria-label="Vera client portal home">
              <Logo size={40} />
              <span className="portal-mono hidden text-xs uppercase tracking-[0.08em] text-portal-muted sm:inline">Client portal</span>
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
          <div className="portal-noprint flex items-center gap-5 text-sm">
          <a href="/" className="hidden text-portal-muted hover:text-portal-ink md:inline">Back to tryvera.dev</a>
          {viewer.mode === 'live' && (
            <form action="/portal/auth/signout" method="post" className="portal-noprint flex items-center gap-3 text-sm">
              <span className="hidden text-portal-muted sm:inline">{viewer.email}</span>
              <a href="/portal/set-password" className="hidden text-portal-muted underline hover:text-portal-ink sm:inline">Change password</a>
              <button className="border-[1.5px] border-portal-ink px-3 py-1.5 hover:bg-portal-sunken">Sign out</button>
            </form>
          )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}

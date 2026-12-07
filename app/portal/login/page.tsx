import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getViewer } from '@/lib/portal/data';
import Logo from '@/components/Logo';
import { isPortalDemo, isPortalUnavailable } from '@/lib/portal/supabase-server';
import { LoginForm } from './login-form';

export const metadata = { title: 'Sign in' };
export const dynamic = 'force-dynamic';

export default async function LoginPage({ searchParams }: { searchParams: { next?: string; error?: string } }) {
  const demo = isPortalDemo();
  // Already signed in (sessions persist): go straight to the dashboard.
  if (!demo && !isPortalUnavailable() && (await getViewer())) redirect('/portal');
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-16">
      <a href="/" aria-label="Vera home" className="self-start">
        <Logo size={44} />
      </a>
      <h1 className="portal-display mt-6 text-6xl">Sign in to your dashboard</h1>
      <p className="mt-3 text-portal-muted">See your Vera Score, where you rank on Google, your reviews and what we did this month.</p>
      <div className="portal-card mt-8 p-6">
        {demo ? (
          <p className="text-sm">
            The portal is in demo mode, so there is no login yet.{' '}
            <Link href="/portal" className="font-semibold underline">
              Open the demo dashboard
            </Link>
            .
          </p>
        ) : (
          <LoginForm next={searchParams.next} linkError={searchParams.error === 'link'} />
        )}
      </div>
      <p className="mt-6 text-xs text-portal-muted">
        Accounts are set up by Vera. Need access? Email hello@tryvera.dev. <a href="/" className="underline">Back to tryvera.dev</a>
      </p>
    </main>
  );
}

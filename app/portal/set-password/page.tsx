import { redirect } from 'next/navigation';
import Logo from '@/components/Logo';
import { getViewer } from '@/lib/portal/data';
import { SetPasswordForm } from './set-password-form';

export const metadata = { title: 'Set your password' };
export const dynamic = 'force-dynamic';

// Reached from a reset link (signed in by the callback) or from "Change password" in the header.
export default async function SetPasswordPage() {
  const viewer = await getViewer();
  if (!viewer || viewer.mode !== 'live') redirect('/portal/login');
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-16">
      <a href="/" aria-label="Vera home" className="self-start">
        <Logo size={44} />
      </a>
      <h1 className="portal-display mt-6 text-5xl">Set your password</h1>
      <p className="mt-3 text-portal-muted">For {viewer.email}. Next time, just sign in with your email and this password.</p>
      <div className="portal-card mt-8 p-6">
        <SetPasswordForm />
      </div>
    </main>
  );
}

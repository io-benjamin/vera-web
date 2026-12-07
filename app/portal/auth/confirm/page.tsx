'use client';

import { createBrowserClient } from '@supabase/ssr';
import { useEffect, useState } from 'react';

// Invite links land here with the session in the URL fragment (#access_token=…),
// which never reaches the server. Store it, then continue to `next`.
export default function ConfirmPage() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('next');
    const next = raw && raw.startsWith('/portal') && !raw.startsWith('//') ? raw : '/portal';
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const access_token = hash.get('access_token');
    const refresh_token = hash.get('refresh_token');
    const code = params.get('code');
    if (code) {
      window.location.replace(`/portal/auth/callback?code=${encodeURIComponent(code)}&next=${encodeURIComponent(next)}`);
      return;
    }
    if (!access_token || !refresh_token) {
      setFailed(true);
      return;
    }
    const supabase = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    supabase.auth.setSession({ access_token, refresh_token }).then(({ error }) => {
      if (error) setFailed(true);
      else window.location.replace(next);
    });
  }, []);

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-16">
      {failed ? (
        <>
          <h1 className="portal-display text-4xl">That link didn&apos;t work</h1>
          <p className="mt-3 text-portal-muted">
            It may have expired. Go to the{' '}
            <a href="/portal/login" className="underline">
              sign-in page
            </a>{' '}
            and use &ldquo;Forgot your password&rdquo; to get a fresh one.
          </p>
        </>
      ) : (
        <p className="text-portal-muted">Signing you in…</p>
      )}
    </main>
  );
}

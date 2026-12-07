import type { Metadata } from 'next';
import Logo from '@/components/Logo';
import { isPortalUnavailable } from '@/lib/portal/supabase-server';
import './portal.css';

export const metadata: Metadata = {
  title: { default: 'Vera Portal', template: '%s | Vera Portal' },
  robots: { index: false, follow: false },
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  if (isPortalUnavailable()) {
    return (
      <div className="portal">
        <main style={{ maxWidth: 520, margin: '0 auto', padding: '120px 24px', fontFamily: 'var(--font-body), sans-serif' }}>
          <a href="/" aria-label="Vera home"><Logo size={44} /></a>
          <h1 style={{ fontSize: 32, fontWeight: 700, marginTop: 32 }}>The client portal is being set up.</h1>
          <p style={{ marginTop: 16, fontSize: 18, lineHeight: 1.6 }}>
            Clients will be able to sign in here soon. Until then, email <a href="mailto:hello@tryvera.dev">hello@tryvera.dev</a> for
            your latest report, or <a href="/">go back to the site</a>.
          </p>
        </main>
      </div>
    );
  }
  return <div className="portal">{children}</div>;
}

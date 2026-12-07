import type { Metadata } from 'next';
import { Container } from '@/components/Blocks';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How Vera handles the information you send through tryvera.dev.',
  alternates: { canonical: '/privacy' },
};

// TODO(Ben): have this reviewed before launch, especially once analytics or the client portal go live.
export default function PrivacyPage() {
  return (
    <Container className="pb-24 pt-10">
      <h1 className="font-display text-[clamp(56px,7vw,104px)] leading-[0.9]">Privacy</h1>
      <div className="prose-vera mt-8 max-w-[44em] text-[18px] text-body">
        <p>Last updated December 2026.</p>
        <h2>What we collect</h2>
        <p>When you use the contact form or the free website check, we receive what you type: your name, email, business details, message and website address. The website check also reads the public page at the address you enter.</p>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to you and run the check you asked for. When you run the website check, we keep the results with your email and may email you about them.</li>
          <li>To keep a record of requests so we can follow up.</li>
        </ul>
        <p>We don&apos;t sell your information or share it with advertisers.</p>
        <h2>Where it&apos;s stored</h2>
        <p>Form submissions are stored with our database provider, Supabase. Email goes through our email provider.</p>
        <h2>Your choices</h2>
        <p>Email <a href={`mailto:${site.email}`} className="link-underline">{site.email}</a> and we&apos;ll show you what we have or delete it.</p>
      </div>
    </Container>
  );
}

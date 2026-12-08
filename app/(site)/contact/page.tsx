import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { Container, Eyebrow } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { site } from '@/lib/site';

const description = 'Contact Vera, the technology partner for small businesses in Chester, VA. Book an assessment or a free 30-minute call. Serving Chesterfield, Richmond and beyond.';

export const metadata: Metadata = {
  title: 'Contact',
  description,
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Contact | Vera', description, url: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Contact', path: '/contact' }])} />
      <Container className="grid gap-12 pb-24 pt-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Eyebrow>Contact · book an assessment or a free 30-minute call</Eyebrow>
          <h1 className="font-display mt-4 text-[clamp(56px,7.4vw,112px)] leading-[0.86]">
            Let&apos;s
            <br />
            <span className="text-forest">talk.</span>
          </h1>
          <p className="mt-7 max-w-[28em] text-[20px] leading-relaxed text-body">
            Tell us a little about your business. We reply within one business day.
          </p>
          <dl className="mt-10 space-y-5 text-[18px]">
            <div>
              <dt className="font-mono text-[13px] text-muted">Email</dt>
              <dd><a href={`mailto:${site.email}`} className="link-underline">{site.email}</a></dd>
            </div>
            {site.phone && (
              <div>
                <dt className="font-mono text-[13px] text-muted">Phone</dt>
                <dd><a href={`tel:${site.phoneTel}`} className="link-underline">{site.phone}</a></dd>
              </div>
            )}
            <div>
              <dt className="font-mono text-[13px] text-muted">Area</dt>
              <dd>Based in {site.city}, {site.region}. Serving Chesterfield County, Richmond, Midlothian and Henrico, and remote clients anywhere.</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </Container>
    </>
  );
}

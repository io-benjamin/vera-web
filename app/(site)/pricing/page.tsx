import type { Metadata } from 'next';
import PricingTabs from '@/components/PricingTabs';
import { Container, CtaBand, Eyebrow, Marquee } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { launchOffer } from '@/lib/site';

const description =
  'Clear prices for local SEO, practical AI and small business websites. Audit $250, setup from $600, monthly plans from $300. No ad spend, no long contracts.';

export const metadata: Metadata = {
  title: 'Pricing: Local SEO, AI and Websites for Small Business',
  description,
  alternates: { canonical: '/pricing' },
  openGraph: { title: 'Pricing | Vera', description, url: '/pricing' },
};

const terms = [
  ['3 months, then monthly', "Search takes a little time to move. After 3 months, stay month to month with 30 days' notice."],
  ['Audit fee comes back', 'Sign up for Foundation within 30 days and the audit is credited in full.'],
  ['No fake promises', 'Nobody can guarantee #1. We guarantee the work and show every change.'],
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Pricing', path: '/pricing' }])} />
      <Container className="pb-16 pt-10">
        <Eyebrow>Pricing · no ad spend, no long contracts</Eyebrow>
        <h1 className="font-display mt-4 text-[clamp(60px,8.4vw,128px)] leading-[0.86]">
          Pick your
          <br />
          <span className="text-forest">starting rung.</span>
        </h1>
        <div className="mt-12">
          <PricingTabs />
        </div>
      </Container>
      <Marquee items={[launchOffer, launchOffer]} />
      <Container>
        <section className="grid gap-10 py-20 md:grid-cols-3">
          {terms.map(([t, d]) => (
            <div key={t} data-reveal>
              <h2 className="font-display text-[30px]">{t}</h2>
              <p className="mt-2 text-[17px] leading-relaxed text-body">{d}</p>
            </div>
          ))}
        </section>
      </Container>
      <CtaBand title={<>Not sure where<br />to start?</>} href="/free-website-check" label="Get a free rank check" />
    </>
  );
}

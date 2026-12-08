import type { Metadata } from 'next';
import PricingTabs from '@/components/PricingTabs';
import { Container, CtaBand, Eyebrow, Marquee } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { launchOffer, partnerPlans } from '@/lib/site';

const description =
  'Clear prices for a small business technology partner: a $299 assessment, projects from $750, and Partner plans from $750 a month. Local SEO from $300 a month. No ad spend, no long contracts.';

export const metadata: Metadata = {
  title: 'Pricing: Technology Partner, Local SEO and AI for Small Business',
  description,
  alternates: { canonical: '/pricing' },
  openGraph: { title: 'Pricing | Vera', description, url: '/pricing' },
};

const terms = [
  ['Assessment fee comes back', 'Start any project within 30 days and the $299 is credited in full.'],
  ['Limits in writing', 'Every plan lists its hours, workflows and reply times. Anything bigger is quoted before we start.'],
  ['3 months, then monthly', "Monthly plans run 3 months, then month to month with 30 days' notice."],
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
        <section className="flex flex-wrap gap-14 py-20">
          <div className="min-w-0 flex-[1_1_320px]">
            <h2 className="font-display text-[clamp(40px,5vw,72px)] leading-[0.9]">Partner plans</h2>
            <p className="mt-5 max-w-[24em] text-[18px] leading-relaxed text-body">After a project, we stay on as your tech team. Software you sign up for is billed at cost.</p>
          </div>
          <div className="grid min-w-0 flex-[2_1_560px] gap-4 sm:grid-cols-2">
            {partnerPlans.map((p, i) => (
              <article key={p.name} data-reveal className={`border-[1.5px] border-ink p-7 ${i === 1 ? 'bg-ink text-[var(--cream)]' : 'bg-paper'}`}>
                <h3 className="font-display text-[36px] leading-[0.95]">{p.name}</h3>
                <div className="font-display mt-1 text-[44px] leading-none">{p.price}<span className="ml-1 text-[15px] font-medium normal-case" style={{ fontFamily: "var(--font-body)" }}>{p.per}</span></div>
                <ul className="mt-5 space-y-2 text-[16px]">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-2"><span aria-hidden="true">✓</span>{it}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </Container>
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
      <CtaBand title={<>Not sure where<br />to start?</>} href="/contact" label="Book an assessment" />
    </>
  );
}

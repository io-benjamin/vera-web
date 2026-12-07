import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, CtaBand, PageHero, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

const description = 'Vera is a local SEO and practical AI studio based in Chester, VA, started by Ben to help small businesses get found without ads.';

export const metadata: Metadata = {
  title: 'About Vera',
  description,
  alternates: { canonical: '/about' },
  openGraph: { title: 'About | Vera', description, url: '/about' },
};

const beliefs = [
  ['No ads', "Paid ads stop the day you stop paying. Organic work keeps paying off, and you keep everything we build."],
  ['Show the work', 'Every change is logged with a date, so you can see what moved your numbers and what didn’t.'],
  ['Small, useful AI', 'AI should take a job off your plate, not add a new app to learn.'],
  ['Plain English', 'One-page reports you can read in two minutes. No jargon, no vanity charts.'],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'About', path: '/about' }])} />
      <PageHero
        eyebrow="About · Chester, VA"
        title="Local people,"
        accent="local search."
        lede="Vera is run by Ben, who builds websites and software in Chester, VA. Helping his family's business show up on Google made it clear how many customers local businesses lose to problems that are quick to fix. Vera does that work for restaurants, salons, contractors, clinics, shops and any business people search for nearby."
      />
      {/* TODO(Ben): add a real photo of you and a few lines in your own words. */}
      <Container>
        <section className="pb-20">
          <SectionTitle>What we believe</SectionTitle>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {beliefs.map(([t, d]) => (
              <div key={t} data-reveal className="border-[1.5px] border-ink bg-paper p-7">
                <h3 className="font-display text-[32px]">{t}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-body">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[18px] text-body">
            See it in practice on <Link href="/work" className="link-underline">our work page</Link>.
          </p>
        </section>
      </Container>
      <CtaBand title={<>Say hi</>} href="/contact" label="Contact us" />
    </>
  );
}

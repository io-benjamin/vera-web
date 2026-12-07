import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, CtaBand, PageHero, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { pastWork } from '@/lib/site';

const description =
  'Fast, mobile-first websites for small businesses in Chester and Richmond, VA, built to rank on Google from day one. From $499.';

export const metadata: Metadata = {
  title: 'Small Business Websites Built to Rank, Chester & Richmond, VA',
  description,
  alternates: { canonical: '/websites' },
  openGraph: { title: 'Small business websites | Vera', description, url: '/websites' },
};

const built = [
  ['Fast on phones', 'Most local searches happen on a phone. Pages load quickly on a weak signal.'],
  ['Readable by Google', 'Clear titles, local pages, and the structured data Google uses for hours, menus and services.'],
  ['Made to convert', 'Call, directions, booking or ordering, one tap from every page.'],
  ['Yours to keep', 'You own the domain and the site. No lock-in.'],
];

export default function WebsitesPage() {
  return (
    <>
      <JsonLd data={[serviceSchema({ name: 'Small business websites', serviceType: 'Web design', description, path: '/websites' }), breadcrumbSchema([{ name: 'Websites', path: '/websites' }])]} />
      <PageHero
        eyebrow="Websites · from $499"
        title="A website that"
        accent="earns its keep."
        lede="Search work goes further on a site that loads fast and tells Google exactly what you do and where. If your current site holds you back, we build one that doesn't, then keep it climbing."
      />
      <Container>
        <section className="pb-16">
          <div className="grid gap-4 md:grid-cols-2">
            {built.map(([t, d]) => (
              <div key={t} data-reveal className="border-[1.5px] border-ink bg-paper p-7">
                <h2 className="font-display text-[32px]">{t}</h2>
                <p className="mt-2 text-[17px] leading-relaxed text-body">{d}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="pb-20">
          <SectionTitle>A site weSites we&apos;ve builtapos;ve built</SectionTitle>
          <ul className="mt-8">
            {pastWork.map((w) => (
              <li key={w.name} data-reveal className="flex flex-wrap items-baseline justify-between gap-4 border-t-[1.5px] border-ink py-6 last:border-b-[1.5px]">
                <span>
                  <span className="font-display block text-[34px]">{w.name}</span>
                  <span className="text-[17px] text-body">{w.desc}</span>
                </span>
                <a href={w.url} target="_blank" rel="noopener noreferrer" className="link-underline py-2 font-semibold text-forest">
                  Visit site<span className="sr-only"> (opens in a new tab)</span> ↗
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[18px] text-body">See <Link href="/pricing" className="link-underline">website prices</Link>.</p>
        </section>
      </Container>
      <CtaBand title={<>Is your site<br />holding you back?</>} href="/free-website-check" label="Run a free website check" />
    </>
  );
}

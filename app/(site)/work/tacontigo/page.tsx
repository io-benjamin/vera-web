import type { Metadata } from 'next';
import { Container, CtaBand, Eyebrow, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { site } from '@/lib/site';

const description =
  'Case study: how Vera is moving Tacontigo, a family taco truck in Chester, VA, up the Google map with organic local SEO. Starting point, every fix, and results as they come in.';

export const metadata: Metadata = {
  title: 'Case Study: Tacontigo, a Chester, VA Taco Truck',
  description,
  alternates: { canonical: '/work/tacontigo' },
  openGraph: { title: 'Case study: Tacontigo | Vera', description, url: '/work/tacontigo', type: 'article' },
};

// Facts from the December 2026 audit and change log. Results get filled in at each monthly report.
const baseline = [
  ['4.5★', 'Google rating'],
  ['91', 'Google reviews'],
  ['Restaurant', 'Primary Google category (too broad)'],
];

const log = [
  ['Dec 2026', 'Website phone number matched to the Google listing'],
  ['Dec 2026', 'Hours corrected everywhere: Tue–Sun 11:30 AM–8:30 PM, closed Monday'],
  ['Dec 2026', 'Page titles rewritten for local searches'],
  ['Dec 2026', 'Restaurant schema, a sitemap and real 404 pages added'],
  ['Dec 2026', 'Each page now loads as its own HTML page Google can read'],
  ['Dec 2026', 'Images cut from about 43 MB to about 12 MB per desktop visit'],
];

const goals = [
  ['#1', 'on the map for “tacos chester va”'],
  ['Top 3', 'for “mexican food chester va”'],
  ['150+', 'Google reviews'],
];

export default function TacontigoCase() {
  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'Case study: Tacontigo, a Chester, VA taco truck',
            description,
            url: `${site.url}/work/tacontigo`,
            author: { '@id': `${site.url}/#business` },
            publisher: { '@id': `${site.url}/#business` },
            datePublished: '2026-12-07',
          },
          breadcrumbSchema([{ name: 'Work', path: '/work' }, { name: 'Tacontigo', path: '/work/tacontigo' }]),
        ]}
      />
      <Container className="pb-16 pt-10">
        <Eyebrow>Case study #1 · Taco truck · Chester, VA · In progress</Eyebrow>
        <h1 className="font-display mt-4 text-[clamp(60px,8.4vw,128px)] leading-[0.86]">
          Tacontigo&apos;s
          <br />
          <span className="text-forest">climb.</span>
        </h1>
        <p className="mt-7 max-w-[36em] text-[20px] leading-relaxed text-body">
          Tacontigo is our family&apos;s taco truck on US-1 in Chester. Great food, loyal regulars, and a Google presence that
          wasn&apos;t pulling its weight. It&apos;s Vera&apos;s first client, and we&apos;re publishing every step.{' '}
          <a href="https://rvatacontigo.com" target="_blank" rel="noopener noreferrer" className="link-underline">Visit their site<span className="sr-only"> (opens in a new tab)</span></a>.
        </p>
      </Container>

      <section className="bg-ink py-16 text-[var(--cream)]">
        <Container>
          <div className="font-mono text-[13px] text-mint">Starting point · December 2026</div>
          <dl className="mt-6 grid gap-6 sm:grid-cols-3">
            {baseline.map(([n, l]) => (
              <div key={l} className="border-t-[1.5px] border-dark-line pt-4">
                <dt className="text-[16px] text-on-dark">{l}</dt>
                <dd className="font-display text-[56px] leading-none">{n}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container>
        <section className="flex flex-wrap gap-14 py-20">
          <SectionTitle className="flex-[1_1_320px]">Change log</SectionTitle>
          <ol className="min-w-0 flex-[2_1_560px]">
            {log.map(([when, what], i) => (
              <li key={what} data-reveal className={`flex gap-6 border-t-[1.5px] border-ink py-5 ${i === log.length - 1 ? 'border-b-[1.5px]' : ''}`}>
                <span className="font-mono w-24 flex-none pt-1 text-[13px] text-muted">{when}</span>
                <span className="text-[18px] leading-normal">{what}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="pb-20">
          <SectionTitle>Goals for March 2027</SectionTitle>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {goals.map(([n, l]) => (
              <div key={l} data-reveal className="border-[1.5px] border-ink bg-paper p-6">
                <div className="font-display text-[64px] leading-none text-forest">{n}</div>
                <div className="mt-2 text-[17px]">{l}</div>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[44em] text-[18px] leading-relaxed text-body">
            Results go here after each monthly report, starting January 2027: map position, calls and direction requests from
            Google, and new reviews, all against the starting point above.
          </p>
        </section>
      </Container>
      <CtaBand title={<>Want a climb<br />like this?</>} href="/free-website-check" label="Get a free rank check" />
    </>
  );
}

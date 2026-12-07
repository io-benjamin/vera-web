import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, CtaBand, PageHero, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { caseStudies, pastWork } from '@/lib/site';

const description = 'Case studies and websites from Vera: local SEO results with a before and after, for local businesses in Chester and Richmond, VA.';

export const metadata: Metadata = {
  title: 'Work: Local SEO Case Studies and Websites',
  description,
  alternates: { canonical: '/work' },
  openGraph: { title: 'Work | Vera', description, url: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Work', path: '/work' }])} />
      <PageHero
        eyebrow="Work"
        title="Every fix,"
        accent="on the record."
        lede="We log each change with the date, the before and the after, then publish the results. Case studies fill in here as clients climb."
      />
      <Container>
        <section className="pb-16">
          <SectionTitle>Case studies</SectionTitle>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {caseStudies.map((c) => (
              <Link key={c.slug} href={`/work/${c.slug}`} data-reveal className="group block border-[1.5px] border-ink bg-ink p-8 text-[var(--cream)] no-underline">
                <div className="font-mono text-[13px] text-mint">{c.type} · {c.location} · {c.status === 'in-progress' ? 'In progress' : 'Complete'}</div>
                <h3 className="font-display mt-3 text-[48px] leading-none">{c.name}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-on-dark">{c.summary}</p>
                <span className="mt-5 inline-block font-semibold text-mint group-hover:underline">Read the case study →</span>
              </Link>
            ))}
            <Link href="/contact" data-reveal className="block border-[1.5px] border-dashed border-ink p-8 no-underline hover:bg-paper">
              <div className="font-mono text-[13px] text-muted">Case study #2</div>
              <h3 className="font-display mt-3 text-[48px] leading-none">Your business?</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-body">The first 3 clients get 40% off their first 3 months in exchange for a published case study.</p>
              <span className="mt-5 inline-block font-semibold text-forest">Talk to us →</span>
            </Link>
          </div>
        </section>
        <section className="pb-20">
          <SectionTitle>Websites</SectionTitle>
          <ul className="mt-8">
            {pastWork.map((w) => (
              <li key={w.name} data-reveal className="flex flex-wrap items-baseline justify-between gap-4 border-t-[1.5px] border-ink py-6 last:border-b-[1.5px]">
                <span>
                  <span className="font-display block text-[34px]">{w.name}</span>
                  <span className="text-[17px] text-body">{w.type} · {w.desc}</span>
                </span>
                <a href={w.url} target="_blank" rel="noopener noreferrer" className="link-underline py-2 font-semibold text-forest">
                  Visit site<span className="sr-only"> (opens in a new tab)</span> ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Container>
      <CtaBand title={<>Want to be<br />next?</>} href="/free-website-check" label="Get a free rank check" />
    </>
  );
}

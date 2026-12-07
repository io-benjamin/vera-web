import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, CtaBand, PageHero } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { guides } from '@/lib/guides';
import { breadcrumbSchema } from '@/lib/schema';

const description =
  'Plain-English answers for small business owners in Chester, Chesterfield and Richmond, VA: what local SEO costs, signs your Google listing is losing customers, reviews and practical AI.';

export const metadata: Metadata = {
  title: 'Guides: Local SEO and Practical AI for Small Business',
  description,
  alternates: { canonical: '/guides' },
  openGraph: { title: 'Guides | Vera', description, url: '/guides' },
};

export default function GuidesIndex() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Guides', path: '/guides' }])} />
      <PageHero
        eyebrow="Guides"
        title="Know before"
        accent="you hire."
        lede="Straight answers to what owners ask us most: what it costs, what is working, and what is quietly costing you customers."
      />
      <Container>
        <ul className="grid gap-4 pb-20 md:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug} data-reveal className="border-[1.5px] border-ink bg-paper p-7">
              <div className="font-mono text-[13px] text-muted">{g.readMinutes} min read</div>
              <h2 className="font-display mt-2 text-[32px] leading-none">
                <Link href={`/guides/${g.slug}`} className="hover:text-forest">{g.title}</Link>
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed text-body">{g.description}</p>
              <Link href={`/guides/${g.slug}`} className="link-underline mt-4 inline-block py-1 font-semibold text-forest">
                Read<span className="sr-only">: {g.short}</span> →
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <CtaBand title={<>Rather we<br />just do it?</>} href="/free-website-check" label="Get a free rank check" />
    </>
  );
}

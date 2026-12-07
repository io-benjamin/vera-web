import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, CtaBand, FaqList, PageHero, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { landingBySlug, landings } from '@/lib/landing';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';

export const dynamicParams = false;

export function generateStaticParams() {
  return landings.map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const l = landingBySlug(params.slug);
  if (!l) return {};
  const path = `/local-seo/${l.slug}`;
  return {
    title: l.title,
    description: l.description,
    alternates: { canonical: path },
    openGraph: { title: `${l.title} | Vera`, description: l.description, url: path },
  };
}

export default function LandingPage({ params }: { params: { slug: string } }) {
  const l = landingBySlug(params.slug);
  if (!l) notFound();
  const path = `/local-seo/${l.slug}`;
  const related = landings.filter((x) => x.slug !== l.slug);

  return (
    <>
      <JsonLd
        data={[
          {
            ...serviceSchema({ name: l.title, serviceType: 'Local search engine optimization', description: l.description, path }),
            areaServed: l.areaServed.map((name) => ({ '@type': 'Place', name })),
          },
          faqSchema(l.faqs),
          breadcrumbSchema([{ name: 'Local SEO', path: '/local-seo' }, { name: l.name, path }]),
        ]}
      />
      <PageHero eyebrow={l.eyebrow} title={l.h1} accent={l.accent} lede={l.lede} />

      <section className="bg-ink py-20 text-[var(--cream)]">
        <Container>
          <SectionTitle className="mb-10">{l.kind === 'place' ? `What's different in ${l.name.replace(', VA', '')}` : 'What matters for you'}</SectionTitle>
          <div className="grid border-t-[1.5px] border-[var(--cream)] lg:grid-cols-3">
            {l.context.map((c, i) => (
              <div key={c.heading} data-reveal className={`py-6 lg:px-6 ${i === 0 ? 'lg:pl-0' : 'lg:border-l-[1.5px] lg:border-dark-line'} ${i === l.context.length - 1 ? 'lg:pr-0' : ''}`}>
                <h3 className="font-display text-[32px] leading-none">{c.heading}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-on-dark">{c.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container>
        <section className="py-20">
          <SectionTitle>What we&apos;d do first</SectionTitle>
          <ol className="mt-10 grid gap-x-10 md:grid-cols-2">
            {l.firstSteps.map(([t, d], i) => (
              <li key={t} data-reveal className="flex gap-5 border-t-[1.5px] border-ink py-6">
                <span className="font-display w-10 flex-none text-[32px] text-forest">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="font-display block text-[28px]">{t}</span>
                  <span className="mt-1 block text-[17px] leading-relaxed text-body">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-[44em] text-[18px] leading-relaxed text-body">
            See the work on a real business in our <Link href="/work/tacontigo" className="link-underline">Tacontigo case study</Link>, how the whole process runs on the <Link href="/local-seo" className="link-underline">local SEO page</Link>, and what it costs on <Link href="/pricing" className="link-underline">pricing</Link>.
          </p>
        </section>

        <section className="flex flex-wrap gap-14 pb-20">
          <div className="min-w-0 flex-[1_1_320px]">
            <SectionTitle>Straight answers</SectionTitle>
            <p className="mt-5 text-[18px] leading-relaxed text-body">
              More on the <Link href="/local-seo" className="link-underline">local SEO page</Link>, or read our <Link href="/guides" className="link-underline">guides</Link>.
            </p>
          </div>
          <div className="min-w-0 flex-[2_1_560px]">
            <FaqList faqs={l.faqs} />
          </div>
        </section>

        <nav aria-label="More areas and industries" className="border-t-[1.5px] border-ink pb-12 pt-8">
          <div className="font-mono text-[13px] text-muted">Also see</div>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/local-seo/${r.slug}`} className="link-underline py-1 font-semibold text-forest">
                  {r.kind === 'place' ? `Local SEO in ${r.name}` : `SEO for ${r.name.toLowerCase()}`}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <CtaBand title={<>Where&apos;s your pin<br />right now?</>} href="/free-website-check" label="Get a free rank check" />
    </>
  );
}

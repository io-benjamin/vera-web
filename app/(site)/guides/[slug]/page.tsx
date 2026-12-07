import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container, CtaBand, Eyebrow } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { guideBySlug, guides } from '@/lib/guides';
import { breadcrumbSchema } from '@/lib/schema';
import { site } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = guideBySlug(params.slug);
  if (!g) return {};
  const path = `/guides/${g.slug}`;
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: path },
    openGraph: { title: g.title, description: g.description, url: path, type: 'article', publishedTime: g.published, modifiedTime: g.updated },
  };
}

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function GuidePage({ params }: { params: { slug: string } }) {
  const g = guideBySlug(params.slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const more = guides.filter((x) => x.slug !== g.slug);

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: g.title,
            description: g.description,
            url: `${site.url}${path}`,
            datePublished: g.published,
            dateModified: g.updated,
            author: { '@id': `${site.url}/#business` },
            publisher: { '@id': `${site.url}/#business` },
          },
          breadcrumbSchema([{ name: 'Guides', path: '/guides' }, { name: g.short, path }]),
        ]}
      />
      <Container className="pb-20 pt-10">
        <article className="max-w-[46em]">
          <Eyebrow>
            <Link href="/guides" className="link-underline">Guides</Link> · {g.readMinutes} min read · Updated {fmt(g.updated)}
          </Eyebrow>
          <h1 className="font-display mt-4 text-[clamp(44px,6vw,84px)] leading-[0.9]">{g.title}</h1>
          <p className="mt-7 text-[20px] leading-relaxed text-body">{g.intro}</p>
          {g.blocks.map((b, i) => (
            <section key={b.h ?? i} className="mt-12">
              {b.h && <h2 className="font-display text-[clamp(32px,3.6vw,44px)] leading-none">{b.h}</h2>}
              {b.list && (
                <ul className="mt-5 grid gap-3">
                  {b.list.map((item) => (
                    <li key={item} className="flex gap-4 border-t-[1.5px] border-ink pt-3 text-[18px] leading-relaxed text-body">
                      <span aria-hidden="true" className="text-forest">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {b.p?.map((para) => (
                <p key={para} className="mt-5 text-[18px] leading-relaxed text-body">{para}</p>
              ))}
            </section>
          ))}
          <p className="mt-12 border-t-[1.5px] border-ink pt-6 text-[18px] leading-relaxed text-body">
            Written by Vera, a local SEO and practical AI studio in Chester, VA. See our <Link href="/local-seo" className="link-underline">local SEO service</Link> or the <Link href="/work/tacontigo" className="link-underline">Tacontigo case study</Link>.
          </p>
        </article>

        <nav aria-label="More guides" className="mt-16 border-t-[1.5px] border-ink pt-8">
          <div className="font-mono text-[13px] text-muted">More guides</div>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/guides/${m.slug}`} className="link-underline py-1 font-semibold text-forest">{m.short}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <CtaBand title={<>Want us to<br />check yours?</>} href={g.cta.href} label={g.cta.label} />
    </>
  );
}

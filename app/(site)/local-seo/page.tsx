import type { Metadata } from 'next';
import Link from 'next/link';
import ProfileMeter from '@/components/ProfileMeter';
import { Container, CtaBand, FaqList, PageHero, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { industries, seoFaqs } from '@/lib/site';

const description =
  'Organic local SEO for small businesses in Chester, Richmond and Chesterfield, VA. Google Business Profile, listings, reviews and website fixes that move you up the map, with no ads.';

export const metadata: Metadata = {
  title: 'Local SEO for Small Businesses in Chester & Richmond, VA',
  description,
  alternates: { canonical: '/local-seo' },
  openGraph: { title: 'Local SEO for small businesses | Vera', description, url: '/local-seo' },
};

const steps = [
  ['Week 1', 'We find the gaps', "Where you rank today for the searches that matter, who's beating you, and why."],
  ['Weeks 2–4', 'We fix them', "We handle the fixes, fastest wins first. You don't have to touch a thing."],
  ['Every week', 'We keep you climbing', 'Steady work behind the scenes, so you keep moving up and stay there.'],
  ['Every month', 'You see the results', 'One page: calls, directions, map position and reviews against where you started.'],
];

const fixes = [
  ['Google Business Profile', 'Your most important listing, set up to win and kept active.', '/local-seo/google-business-profile'],
  ['Listings everywhere', 'Your business shown correctly across the sites Google trusts.', null],
  ['Reviews', 'More reviews from happy customers, and every one answered.', null],
  ['Your website', 'The changes that help Google understand you and rank you.', '/websites'],
] as const;

export default function LocalSeoPage() {
  return (
    <>
      <JsonLd data={[serviceSchema({ name: 'Local SEO', serviceType: 'Local search engine optimization', description, path: '/local-seo' }), faqSchema(seoFaqs), breadcrumbSchema([{ name: 'Growth: local SEO', path: '/local-seo' }])]} />
      <PageHero
        eyebrow="01 / More customers · Local SEO in Chester & Richmond, VA"
        title="Climb the"
        accent="map."
        lede="When someone nearby searches for what you sell, Google shows three businesses on a map. We work on the things that decide who those three are: your Google profile, your listings, your reviews and your website. No ads, ever."
      >
        <ProfileMeter />
      </PageHero>

      <section className="bg-ink py-20 text-[var(--cream)]">
        <Container>
          <SectionTitle className="mb-10">How it works</SectionTitle>
          <ol className="grid border-t-[1.5px] border-[var(--cream)] sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([when, title, desc], i) => (
              <li key={title} data-reveal className={`py-6 lg:px-6 ${i === 0 ? 'lg:pl-0' : 'lg:border-l-[1.5px] lg:border-dark-line'} ${i === 3 ? 'lg:pr-0' : ''}`}>
                <div className="font-mono text-[13px] text-mint">{when}</div>
                <h3 className="font-display mt-2 text-[34px]">{title}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-on-dark">{desc}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Container>
        <section className="py-20">
          <SectionTitle>What we handle</SectionTitle>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {fixes.map(([title, desc, href]) => (
              <div key={title} data-reveal className="border-[1.5px] border-ink bg-paper p-7">
                <h3 className="font-display text-[32px]">{title}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-body">{desc}</p>
                {href && <Link href={href} className="link-underline mt-4 inline-block py-1 font-semibold text-forest">Learn more →</Link>}
              </div>
            ))}
          </div>
        </section>

        <section className="pb-20">
          <SectionTitle>Who it&apos;s for</SectionTitle>
          <p className="mt-5 max-w-[40em] text-[18px] leading-relaxed text-body">Any business whose customers search nearby. The work is the same; the searches and the competitors change.</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {industries.map((ind) => (
              <li key={ind.name} data-reveal className="border-[1.5px] border-ink px-4 py-2.5 text-[16px] font-semibold">{ind.name}</li>
            ))}
          </ul>
        </section>

        <section className="flex flex-wrap gap-14 pb-20">
          <div className="min-w-0 flex-[1_1_320px]">
            <SectionTitle>Straight answers</SectionTitle>
            <p className="mt-5 text-[18px] leading-relaxed text-body">Ask us anything else on a free 30-minute call. See <Link href="/pricing" className="link-underline">plans and pricing</Link>, or read <Link href="/guides/local-seo-cost-richmond" className="link-underline">what local SEO costs</Link>.</p>
            <p className="mt-5 text-[18px] leading-relaxed text-body">
              Local SEO in <Link href="/local-seo/chesterfield-va" className="link-underline">Chesterfield &amp; Chester</Link>, <Link href="/local-seo/richmond-va" className="link-underline">Richmond</Link> and <Link href="/local-seo/midlothian-va" className="link-underline">Midlothian</Link>, and for <Link href="/local-seo/restaurants" className="link-underline">restaurants</Link> and <Link href="/local-seo/home-services" className="link-underline">home services</Link>.
            </p>
          </div>
          <div className="min-w-0 flex-[2_1_560px]">
            <FaqList faqs={seoFaqs} />
          </div>
        </section>
      </Container>

      <CtaBand title={<>Where do you show up<br />on Google?</>} href="/free-website-check" label="Get a free rank check" />
    </>
  );
}

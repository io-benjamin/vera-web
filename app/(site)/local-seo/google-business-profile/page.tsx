import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, CtaBand, PageHero, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';

const description =
  'Google Business Profile optimization for small businesses in Chester and Richmond, VA: categories, services, hours, photos, posts and review replies that help you show up in the map pack.';

export const metadata: Metadata = {
  title: 'Google Business Profile Optimization in Chester & Richmond, VA',
  description,
  alternates: { canonical: '/local-seo/google-business-profile' },
  openGraph: { title: 'Google Business Profile optimization | Vera', description, url: '/local-seo/google-business-profile' },
};

const items = [
  ['Categories', 'Your primary category decides which searches you can show up for. Most profiles we see pick one that is too broad, or skip the secondary ones.'],
  ['Services and products', 'Each service listed in your own words, so Google can match you to more specific searches.'],
  ['Hours that stay right', "Regular hours, holiday hours and special hours, so nobody drives over to find you closed."],
  ['Photos', 'Real, recent photos of your work, your team and your place. Profiles with fresh photos tend to get more clicks.'],
  ['Weekly posts', "Short updates, offers and events that show Google and customers you're active."],
  ['Reviews and replies', 'A link and QR card that make asking easy, and a thoughtful reply to every review.'],
  ['Ready for Google\'s Ask button', 'Services, attributes and a clear description, so the AI answers in Maps get your business right.'],
  ['Protection', "Google profiles can be edited by anyone suggesting changes. We watch for unwanted edits and fix them."],
];

export default function GbpPage() {
  return (
    <>
      <JsonLd data={[serviceSchema({ name: 'Google Business Profile optimization', serviceType: 'Google Business Profile management', description, path: '/local-seo/google-business-profile' }), breadcrumbSchema([{ name: 'Local SEO', path: '/local-seo' }, { name: 'Google Business Profile', path: '/local-seo/google-business-profile' }])]} />
      <PageHero
        eyebrow="Local SEO / Google Business Profile"
        title="Your profile is"
        accent="your storefront."
        lede="For most local searches, people decide from your Google Business Profile before they ever see your website. It's the fastest thing to fix and the first thing we work on."
      />
      <Container>
        <section className="pb-20">
          <SectionTitle>What we set up and keep fresh</SectionTitle>
          <ol className="mt-10 grid gap-x-10 md:grid-cols-2">
            {items.map(([t, d], i) => (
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
            Profile work is part of every <Link href="/pricing" className="link-underline">Foundation setup</Link>, and the weekly upkeep is part of the Maintain and Grow plans. Want the full picture first? Read <Link href="/local-seo" className="link-underline">how local SEO works</Link>.
          </p>
        </section>
      </Container>
      <CtaBand title={<>How strong is<br />your profile?</>} href="/free-website-check" label="Get a free rank check" />
    </>
  );
}

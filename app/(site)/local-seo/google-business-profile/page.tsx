import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, CtaBand, PageHero, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';

const description =
  'Google Business Profile optimization for small businesses in Chester and Richmond, VA. We set up, manage and protect your profile so you show up in the map pack and win the click.';

export const metadata: Metadata = {
  title: 'Google Business Profile Optimization in Chester & Richmond, VA',
  description,
  alternates: { canonical: '/local-seo/google-business-profile' },
  openGraph: { title: 'Google Business Profile optimization | Vera', description, url: '/local-seo/google-business-profile' },
};

const items = [
  ['Show up for more searches', 'Your profile matched to the searches your customers actually type, not just the obvious one.'],
  ['Look like the obvious choice', 'A profile that looks active, trusted and current next to the businesses around you.'],
  ['No more wrong details', 'Hours, holidays and contact details right everywhere, so nobody drives over to find you closed.'],
  ['More reviews, handled well', 'A steady flow of reviews from happy customers, and a thoughtful reply to every one.'],
  ["Ready for Google's AI answers", 'When people ask Google about you, the answers they get are right.'],
  ['Protected', 'Anyone can suggest edits to your profile. We watch for unwanted changes and undo them.'],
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
          <SectionTitle>What you get</SectionTitle>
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

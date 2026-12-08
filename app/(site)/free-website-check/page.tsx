import type { Metadata } from 'next';
import WebsiteCheck from '@/components/WebsiteCheck';
import { Container, CtaBand, Eyebrow } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

const description = 'Free website check for small businesses: get a score for speed, mobile, security and on-page SEO in seconds, and see how many issues are holding you back.';

export const metadata: Metadata = {
  title: 'Free Website Check for Small Businesses',
  description,
  alternates: { canonical: '/free-website-check' },
  openGraph: { title: 'Free website check | Vera', description, url: '/free-website-check' },
};

export default function FreeCheckPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Free website check', path: '/free-website-check' }])} />
      <Container className="grid gap-12 pb-20 pt-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow>Free · about 10 seconds</Eyebrow>
          <h1 className="font-display mt-4 text-[clamp(56px,7.4vw,112px)] leading-[0.86]">
            Check your
            <br />
            <span className="text-forest">website.</span>
          </h1>
          <p className="mt-7 max-w-[28em] text-[20px] leading-relaxed text-body">
            Enter your site and we&apos;ll check what Google and your customers run into first: speed, mobile, security, titles,
            descriptions and headings. You get a score and a count of what&apos;s wrong. We&apos;ll email you the full report.
          </p>
        </div>
        <WebsiteCheck />
      </Container>
      <CtaBand title={<>Want the full<br />picture?</>} href="/pricing" label="See the $299 assessment" />
    </>
  );
}

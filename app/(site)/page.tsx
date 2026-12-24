import type { Metadata } from 'next';
import Link from 'next/link';
import MapClimb from '@/components/MapClimb';
import MorphWord from '@/components/MorphWord';
import { Container, Eyebrow } from '@/components/Blocks';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Vera | Technology Partner for Contractors & Small Businesses in Chester & Richmond, VA' },
  description: site.description,
  alternates: { canonical: '/' },
};

// The first word is what Google and screen readers see; the rest cycle in the hero.
const HERO_WORDS = ['you', 'a plumber', 'a dentist', 'a barber', 'tacos', 'a roofer', 'a mechanic', 'a florist', 'a lawyer'];

export default function Home() {
  return (
    <>
      <Container className="flex flex-wrap items-stretch gap-14 pb-24 pt-12">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col justify-center">
          <Eyebrow className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-forest" aria-hidden="true" />
            Technology partner · Chester &amp; Richmond, VA
          </Eyebrow>
          <h1 className="font-display mt-5 text-[clamp(56px,5.6vw,84px)] leading-[0.88]">
            Someone nearby
            <br />
            is searching
            <br />
            for <MorphWord words={HERO_WORDS} className="text-forest" />
            <br />
            right now.
          </h1>
          <p className="mt-7 max-w-[26em] text-[20px] leading-relaxed text-body sm:text-[21px]">
            Vera helps contractors, staffing companies and other small businesses find more work and spend less time on everything around it.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="btn btn-forest text-[17px]">Get in touch</Link>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_520px]">
          <MapClimb />
        </div>
      </Container>

      <Container>
        <section data-reveal className="flex flex-wrap items-end justify-between gap-8 border-t border-line pb-28 pt-20">
          <h2 className="font-display flex-[1_1_520px] text-[clamp(40px,5vw,72px)] leading-[0.9]">
            Built for the
            <br />
            <span className="text-forest">businesses that build.</span>
          </h2>
          <p className="max-w-[24em] flex-[0_1_420px] text-[19px] leading-relaxed text-body">
            Tell us what&apos;s slowing you down and we&apos;ll tell you honestly whether we can help.
          </p>
        </section>
      </Container>
    </>
  );
}

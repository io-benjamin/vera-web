import type { Metadata } from 'next';
import Link from 'next/link';
import MapClimb from '@/components/MapClimb';
import MorphWord from '@/components/MorphWord';
import { Container, CtaBand, Eyebrow, Marquee } from '@/components/Blocks';
import { industries, site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Vera | Local SEO and Practical AI for Small Business in Chester & Richmond, VA' },
  description: site.description,
  alternates: { canonical: '/' },
};

const searches = ['plumber open now', 'hair salon near me', 'roof repair midlothian', 'dentist accepting new patients', 'auto repair chester va', 'dog groomer near me', 'tacos near me', 'yoga class richmond'];

// The first word is what Google and screen readers see; the rest cycle in the hero.
const HERO_WORDS = ['you', 'a plumber', 'a dentist', 'a barber', 'tacos', 'a roofer', 'a mechanic', 'a florist', 'a lawyer'];

export default function Home() {
  return (
    <>
      <Container className="flex flex-wrap items-stretch gap-14 pb-24 pt-12">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col justify-center">
          <Eyebrow className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-forest" aria-hidden="true" />
            Local SEO and practical AI · Chester &amp; Richmond, VA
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
          <p className="mt-7 max-w-[28em] text-[20px] leading-relaxed text-body sm:text-[21px]">
            We move small businesses up Google, without ads, and set up AI so you never miss the new customers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/free-website-check" className="btn btn-forest text-[17px]">Get a free rank check</Link>
            <Link href="/local-seo" className="btn btn-line text-[17px]">How it works</Link>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_520px]">
          <MapClimb />
        </div>
      </Container>

      <Marquee items={searches} />

      <Container>
        <section aria-label="Services" className="grid gap-0 py-28 md:grid-cols-2">
          <div data-reveal className="pb-12 md:pb-0 md:pr-10">
            <div className="font-mono text-[13px] text-forest">01 / Organic search</div>
            <h2 className="font-display mt-3 text-[56px] leading-[0.9] sm:text-[64px]">Climb the map</h2>
            <p className="mt-5 max-w-[30em] text-[19px] leading-relaxed text-body">
              More people find you on Google and Maps. You see the climb in a one-page report every month.
            </p>
            <Link href="/local-seo" className="link-underline mt-6 inline-block py-2 text-[17px] font-semibold text-forest">How local SEO works →</Link>
          </div>
          <div data-reveal className="border-t border-line pt-12 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <div className="font-mono text-[13px] text-forest">02 / Practical AI</div>
            <h2 className="font-display mt-3 text-[56px] leading-[0.9] sm:text-[64px]">Catch every customer</h2>
            <p className="mt-5 max-w-[30em] text-[19px] leading-relaxed text-body">
              Missed calls get a text back, reviews get a reply, quotes get a follow-up. You approve, AI does the rest.
            </p>
            <Link href="/ai" className="link-underline mt-6 inline-block py-2 text-[17px] font-semibold text-forest">See the AI jobs →</Link>
          </div>
        </section>
      </Container>

      <section className="bg-ink py-28 text-[var(--cream)]">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 data-reveal className="font-display text-[clamp(44px,5vw,72px)] leading-[0.9]">
              If people search for it,
              <br />
              <span className="text-mint">we can help them find you.</span>
            </h2>

          </div>
          <ul className="mt-14 grid border-t border-dark-line sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => (
              <li key={ind.name} data-reveal className="border-b border-dark-line py-6 sm:pr-6">
                <span className="font-display block text-[26px] leading-none">{ind.name}</span>
                <span className="font-mono mt-2 block text-[12px] text-mint">{ind.searches}</span>
              </li>
            ))}
          </ul>
          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              ['Audit', 'Where you rank today, and who is beating you.'],
              ['Fix', "We handle it. You don't lift a finger."],
              ['Report', 'One page a month showing the climb.'],
            ].map(([t, d], i) => (
              <li key={t} data-reveal className="flex gap-5">
                <span className="font-display w-10 text-[40px] leading-none text-mint">{i + 1}</span>
                <span>
                  <span className="font-display block text-[30px] leading-none">{t}</span>
                  <span className="mt-2 block text-[17px] text-on-dark">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <Link href="/work" className="btn mt-12 bg-[var(--cream)] text-ink hover:bg-[var(--mint)]">See our work</Link>
        </Container>
      </section>

      <div className="pt-4" />
      <CtaBand title={<>Where do you show up<br />on Google?</>} href="/free-website-check" label="Get a free rank check" />
    </>
  );
}

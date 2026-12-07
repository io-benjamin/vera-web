import type { Metadata } from 'next';
import Link from 'next/link';
import MapClimb from '@/components/MapClimb';
import MissedCallDemo from '@/components/MissedCallDemo';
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
      <Container className="pb-32 pt-20 sm:pt-28">
        <Eyebrow>Local SEO and practical AI · Chester &amp; Richmond, VA</Eyebrow>
        <h1 className="font-display mt-6 text-[clamp(56px,7vw,108px)] leading-[0.88]">
          Someone nearby
          <br />
          is searching
          <br />
          for <MorphWord words={HERO_WORDS} className="text-forest" />
          <br />
          right now.
        </h1>
        <p className="mt-10 max-w-[30em] text-[19px] leading-relaxed text-muted">
          We move small businesses up Google, without ads, and set up AI so you never miss the new customers.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link href="/free-website-check" className="btn btn-forest text-[17px]">Get a free rank check</Link>
          <Link href="/local-seo" className="link-underline text-[17px] font-semibold">How it works →</Link>
        </div>
      </Container>

      <Marquee items={searches} />

      <Container>
        <section aria-labelledby="seo-h" className="flex flex-wrap items-center gap-16 py-32">
          <div data-reveal className="min-w-0 flex-[1_1_360px]">
            <div className="font-mono text-[13px] text-forest">01 / Organic search</div>
            <h2 id="seo-h" className="font-display mt-3 text-[clamp(40px,4vw,56px)] leading-[0.95]">Climb the map</h2>
            <p className="mt-5 max-w-[24em] text-[18px] leading-relaxed text-muted">
              More people find you on Google and Maps. You see the climb in a one-page report every month.
            </p>
            <Link href="/local-seo" className="link-underline mt-8 inline-block text-[17px] font-semibold text-forest">How local SEO works →</Link>
          </div>
          <div className="min-w-0 flex-[1_1_460px]">
            <MapClimb />
          </div>
        </section>

        <section aria-labelledby="ai-h" className="flex flex-wrap-reverse items-center gap-16 border-t border-line py-32">
          <div className="min-w-0 flex-[1_1_460px]">
            <MissedCallDemo />
          </div>
          <div data-reveal className="min-w-0 flex-[1_1_360px]">
            <div className="font-mono text-[13px] text-forest">02 / Practical AI</div>
            <h2 id="ai-h" className="font-display mt-3 text-[clamp(40px,4vw,56px)] leading-[0.95]">Catch every customer</h2>
            <p className="mt-5 max-w-[24em] text-[18px] leading-relaxed text-muted">
              Missed calls get a text back, reviews get a reply, quotes get a follow-up. You approve, AI does the rest.
            </p>
            <Link href="/ai" className="link-underline mt-8 inline-block text-[17px] font-semibold text-forest">See the AI jobs →</Link>
          </div>
        </section>
      </Container>

      <Container>
        <section className="border-t border-line py-28">
          <h2 data-reveal className="font-display max-w-[14em] text-[clamp(36px,4vw,52px)] leading-[0.95]">
            If people search for it, we can help them find you.
          </h2>
          <p data-reveal className="mt-6 max-w-[44em] text-[18px] leading-relaxed text-muted">
            {industries.map((i) => i.name).join(' · ')}
          </p>
          <ol className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              ['Audit', 'Where you rank today, and who is beating you.'],
              ['Fix', "We handle it. You don't lift a finger."],
              ['Report', 'One page a month showing the climb.'],
            ].map(([t, d], i) => (
              <li key={t} data-reveal>
                <span className="font-mono text-[13px] text-forest">0{i + 1}</span>
                <span className="font-display mt-2 block text-[28px] leading-none">{t}</span>
                <span className="mt-2 block text-[17px] text-muted">{d}</span>
              </li>
            ))}
          </ol>
          <Link href="/work" className="link-underline mt-12 inline-block text-[17px] font-semibold text-forest">See our work →</Link>
        </section>
      </Container>

      <CtaBand title={<>Where do you show up<br />on Google?</>} href="/free-website-check" label="Get a free rank check" />
    </>
  );
}

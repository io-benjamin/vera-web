import type { Metadata } from 'next';
import Link from 'next/link';
import MapClimb from '@/components/MapClimb';
import MorphWord from '@/components/MorphWord';
import { Container, CtaBand, Eyebrow, Marquee } from '@/components/Blocks';
import { industries, pillars, site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Vera | Technology Partner for Small Businesses in Chester & Richmond, VA' },
  description: site.description,
  alternates: { canonical: '/' },
};

// The first word is what Google and screen readers see; the rest cycle in the hero.
const HERO_WORDS = ['you', 'a plumber', 'a dentist', 'a barber', 'tacos', 'a roofer', 'a mechanic', 'a florist', 'a lawyer'];

const outcomes = ['More calls from Google', 'Every lead answered', 'Quotes followed up', 'Hours back every week', 'Your tools connected', 'Numbers you can trust', 'One partner for all of it'];


export default function Home() {
  return (
    <>
      <Container className="flex flex-wrap items-stretch gap-14 pb-24 pt-12">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col justify-center">
          <Eyebrow className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-forest" aria-hidden="true" />
            Technology partner for small businesses · Chester &amp; Richmond, VA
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
            Vera is the technology partner for small businesses. We make sure customers find you, every lead gets an answer fast, and you can see what&apos;s working, without hiring a tech team.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-forest text-[17px]">Book an assessment</Link>
            <Link href="/free-website-check" className="btn btn-line text-[17px]">Free rank check</Link>
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_520px]">
          <MapClimb />
        </div>
      </Container>

      <Marquee items={outcomes} />

      <Container>
        <section aria-label="What Vera does" className="grid gap-0 py-28 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div
              key={p.name}
              data-reveal
              className={i === 0 ? 'pb-12 md:pb-0 md:pr-10' : `border-t border-line pt-12 md:border-l md:border-t-0 md:pl-10 md:pt-0 ${i < pillars.length - 1 ? 'pb-12 md:pb-0 md:pr-10' : ''}`}
            >
              <div className="font-mono text-[13px] text-forest">{p.n} / {p.name}</div>
              <h2 className="font-display mt-3 text-[52px] leading-[0.9] sm:text-[60px]">{p.title}</h2>
              <p className="mt-5 max-w-[30em] text-[19px] leading-relaxed text-body">{p.desc}</p>
              <Link href={p.href} className="link-underline mt-6 inline-block py-2 text-[17px] font-semibold text-forest">{p.cta} →</Link>
            </div>
          ))}
        </section>
      </Container>

      <section className="bg-ink py-28 text-[var(--cream)]">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 data-reveal className="font-display text-[clamp(44px,5vw,72px)] leading-[0.9]">
              If it runs your business,
              <br />
              <span className="text-mint">we can make it run better.</span>
            </h2>

          </div>
          <ul className="mt-14 grid border-t border-dark-line sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => (
              <li key={ind.name} data-reveal className="border-b border-dark-line py-6 sm:pr-6">
                <span className="font-display block text-[26px] leading-none">{ind.name}</span>
                <span className="font-mono mt-2 block text-[12px] text-mint">{ind.wins}</span>
              </li>
            ))}
          </ul>
          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              ['Assess', 'Where customers, time and money are slipping, and a 90-day plan.'],
              ['Implement', "We put it in place. You don't lift a finger."],
              ['Partner', 'We keep it running, report every month and find the next win.'],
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
      <CtaBand title={<>What&apos;s slowing<br />your business down?</>} href="/contact" label="Book an assessment" />
    </>
  );
}

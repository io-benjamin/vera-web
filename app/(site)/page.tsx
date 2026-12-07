import type { Metadata } from 'next';
import Link from 'next/link';
import MapClimb from '@/components/MapClimb';
import { Container, CtaBand, Eyebrow, Marquee } from '@/components/Blocks';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'Vera | Local SEO and Practical AI for Small Business in Chester & Richmond, VA' },
  description: site.description,
  alternates: { canonical: '/' },
};

const searches = ['plumber open now', 'birria near me', 'nail salon chester va', 'roof repair midlothian', 'dentist accepting new patients', 'food truck tonight'];

export default function Home() {
  return (
    <>
      <Container className="flex flex-wrap items-stretch gap-10 pb-14 pt-8">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col justify-center">
          <Eyebrow className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-forest" aria-hidden="true" />
            Local SEO and practical AI · Chester &amp; Richmond, VA
          </Eyebrow>
          <h1 className="font-display mt-5 text-[clamp(60px,8.6vw,132px)] leading-[0.86]">
            Someone nearby
            <br />
            is searching
            <br />
            for you <span className="text-forest">right now.</span>
          </h1>
          <p className="mt-7 max-w-[28em] text-[20px] leading-relaxed text-body sm:text-[21px]">
            Vera moves small businesses up the Google map, one fix at a time, without ads. Then we put AI on the calls and
            follow-ups so you can keep up with the new customers.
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
        <section aria-label="Services" className="grid gap-0 py-20 md:grid-cols-2">
          <div data-reveal className="pb-12 md:pb-0 md:pr-10">
            <div className="font-mono text-[13px] text-forest">01 / Organic search</div>
            <h2 className="font-display mt-3 text-[56px] leading-[0.9] sm:text-[64px]">Climb the map</h2>
            <p className="mt-5 max-w-[30em] text-[19px] leading-relaxed text-body">
              Your Google profile, listings, reviews and website, fixed in the order that moves the map fastest and tracked
              against where you started. You watch your pin move.
            </p>
            <Link href="/local-seo" className="link-underline mt-6 inline-block py-2 text-[17px] font-semibold text-forest">How local SEO works →</Link>
          </div>
          <div data-reveal className="border-t-[1.5px] border-ink pt-12 md:border-l-[1.5px] md:border-t-0 md:pl-10 md:pt-0">
            <div className="font-mono text-[13px] text-forest">02 / Practical AI</div>
            <h2 className="font-display mt-3 text-[56px] leading-[0.9] sm:text-[64px]">Catch every customer</h2>
            <p className="mt-5 max-w-[30em] text-[19px] leading-relaxed text-body">
              More searches mean more calls. AI texts back the ones you miss, drafts review replies and follows up on quotes,
              inside the tools you already use.
            </p>
            <Link href="/ai" className="link-underline mt-6 inline-block py-2 text-[17px] font-semibold text-forest">See the AI jobs →</Link>
          </div>
        </section>
      </Container>

      <section className="bg-ink py-20 text-[var(--cream)]">
        <Container className="flex flex-wrap items-center gap-12">
          <div data-reveal className="min-w-0 flex-[1_1_420px]">
            <div className="font-mono text-[13px] text-mint">Case study #1 · in progress</div>
            <h2 className="font-display mt-3 text-[clamp(44px,5vw,72px)] leading-[0.9]">We start with family</h2>
            <p className="mt-5 max-w-[32em] text-[19px] leading-relaxed text-on-dark">
              Our first client is our own family&apos;s taco truck in Chester. Every fix is logged with the date, the before and
              the after, so you can see exactly what you&apos;d be paying for.
            </p>
            <Link href="/work/tacontigo" className="btn mt-7 bg-[var(--cream)] text-ink hover:bg-[var(--mint)]">Follow the Tacontigo climb</Link>
          </div>
          <ol data-reveal className="min-w-0 flex-[1_1_420px] border-t-[1.5px] border-dark-line">
            {[
              ['Audit', 'Where you rank today, next to 3 competitors.'],
              ['Fix', 'Profile, listings and site, fastest wins first.'],
              ['Report', 'One page a month: calls, map position, reviews.'],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-5 border-b-[1.5px] border-dark-line py-5">
                <span className="font-display w-10 text-[34px] text-mint">{i + 1}</span>
                <span>
                  <span className="font-display block text-[28px]">{t}</span>
                  <span className="text-[17px] text-on-dark">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <div className="pt-4" />
      <CtaBand title={<>Where&apos;s your pin<br />right now?</>} href="/free-website-check" label="Get a free rank check" />
    </>
  );
}

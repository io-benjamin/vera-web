import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import HomeBelow from '@/components/HomeBelow';
import MapClimb from '@/components/MapClimb';
import MorphWord from '@/components/MorphWord';
import PreviewSwitch from '@/components/PreviewSwitch';
import { Container } from '@/components/Blocks';

// Second homepage option for Ben to compare. Preview deployments only.
export const metadata: Metadata = { title: 'Homepage option B', robots: { index: false, follow: false } };

const HERO_WORDS = ['you', 'an electrician', 'a roofer', 'a framing crew', 'a welder', 'a plumber'];

const inquiry = [
  ['Message', 'Answered'],
  ['Follow-up', 'Sent'],
  ['You', 'Notified'],
];

export default function OptionB() {
  if (process.env.VERCEL_ENV === 'production') notFound();
  return (
    <>
      <div className="relative overflow-hidden">
        <div className="grid-paper absolute inset-y-0 right-0 w-full lg:w-[72%]" aria-hidden="true" />
        <Container className="relative grid items-center gap-16 pb-28 pt-16 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
          <div className="min-w-0">
            <h1 className="font-display sentence text-[clamp(52px,6vw,88px)] leading-[0.98]">
              Someone nearby
              <br />
              is searching for
              <br />
              <MorphWord words={HERO_WORDS} className="marker-word" />
              <br />
              right now.
            </h1>
            <p className="mt-8 max-w-[25em] text-[20px] leading-relaxed text-body">
              Vera helps contractors, staffing companies and other small businesses find more work and spend less time on everything around it.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link href="/contact" className="btn btn-forest px-7 text-[17px]">Get in touch →</Link>
              <span className="text-[15px] leading-snug text-muted">Chester &amp; Richmond, VA</span>
            </div>
          </div>
          <div className="relative min-w-0 pb-16 sm:pl-10">
            <div className="soft-card isolate overflow-hidden shadow-[0_24px_60px_-30px_rgba(18,48,31,0.35)]">
              <MapClimb />
            </div>
            <div className="absolute bottom-0 left-4 w-[250px] rounded-[14px] bg-ink p-6 text-[var(--cream)] shadow-[0_24px_50px_-20px_rgba(18,48,31,0.6)] sm:left-0">
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-mint">Example</div>
              <div className="mt-1.5 text-[20px] font-semibold leading-tight">New inquiry, handled.</div>
              <dl className="mt-4 text-[14px]">
                {inquiry.map(([k, v]) => (
                  <div key={k} className="flex justify-between border-t border-dark-line py-2.5 last:pb-0">
                    <dt className="text-on-dark">{k}</dt>
                    <dd className="font-semibold text-mint">✓ {v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </div>
      <HomeBelow sentence />
      <PreviewSwitch current="b" />
    </>
  );
}

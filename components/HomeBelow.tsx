import Link from 'next/link';
import { Container } from '@/components/Blocks';

const audiences = [
  ['Contractors', 'Find more work, and keep the office side moving while you are on site.'],
  ['Staffing companies', 'Less time chasing and admin. More time putting good people on good jobs.'],
];

// Everything under the homepage hero. Kept short on purpose.
export default function HomeBelow({ sentence = false }: { sentence?: boolean }) {
  const type = sentence ? 'font-display sentence' : 'font-display';
  return (
    <Container>
      <section className="border-t border-line pb-28 pt-24">
        <div data-reveal className="grid items-end gap-8 lg:grid-cols-[3fr_2fr]">
          <h2 className={`${type} text-[clamp(40px,5vw,72px)] leading-[0.98]`}>
            Built for the
            <br />
            <span className="marker">businesses that build.</span>
          </h2>
          <p className="max-w-[22em] text-[19px] leading-relaxed text-body lg:justify-self-end">
            Tell us what&apos;s slowing you down. We&apos;ll tell you honestly whether we can help.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {audiences.map(([name, text]) => (
            <div key={name} data-reveal className="soft-card p-8 sm:p-10">
              <h3 className={`${type} text-[34px] leading-none sm:text-[40px]`}>{name}</h3>
              <p className="mt-4 max-w-[24em] text-[18px] leading-relaxed text-body">{text}</p>
            </div>
          ))}
        </div>
        <p data-reveal className="mt-10 text-[17px] text-body">
          Run another kind of small business? <Link href="/contact" className="link-underline font-semibold text-forest">Talk to us too</Link>.
        </p>
      </section>
    </Container>
  );
}

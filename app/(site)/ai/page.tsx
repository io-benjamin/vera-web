import type { Metadata } from 'next';
import MissedCallDemo from '@/components/MissedCallDemo';
import { Container, CtaBand, FaqList, PageHero, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { aiFaqs } from '@/lib/site';

const description =
  'Practical AI for small businesses in Chester and Richmond, VA: missed-call text-back, review reply drafts, quote and booking follow-ups, set up inside the tools you already use.';

export const metadata: Metadata = {
  title: 'Practical AI for Small Businesses in Chester & Richmond, VA',
  description,
  alternates: { canonical: '/ai' },
  openGraph: { title: 'Practical AI for small businesses | Vera', description, url: '/ai' },
};

const jobs = [
  ['Missed calls', 'Text-back in seconds', 'Every missed call gets a friendly text with your hours, menu or booking link.'],
  ['Reviews', 'Replies, drafted', 'A reply for each Google review, in your voice, waiting for one tap to approve.'],
  ['Quotes & bookings', 'Follow-ups that happen', "Reminders and nudges go out on time, so leads don't go cold while you work."],
  ['Questions', 'Answers from your facts', '"Are you open Sunday?" answered from your real hours, never made up.'],
];

const rules = [
  'You set what it can say. Anything outside that comes to you.',
  'It works inside your phone, Google profile and inbox. No new app.',
  "If it isn't saving you time after a month, we switch it off.",
];

export default function AiPage() {
  return (
    <>
      <JsonLd data={[serviceSchema({ name: 'Practical AI for small business', serviceType: 'AI automation', description, path: '/ai' }), faqSchema(aiFaqs), breadcrumbSchema([{ name: 'Practical AI', path: '/ai' }])]} />
      <PageHero
        eyebrow="02 / Practical AI for small business"
        title="Catch every"
        accent="customer."
        lede="Climbing the map brings more calls, more messages and more reviews. We set up AI that handles the small, repeat jobs inside the tools you already use, so a busy rush doesn't cost you the next customer."
      >
        <MissedCallDemo />
      </PageHero>

      <section className="bg-ink py-20 text-[var(--cream)]">
        <Container>
          <SectionTitle className="mb-10">Jobs we hand to AI</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {jobs.map(([tag, title, desc]) => (
              <div key={title} data-reveal className="border-[1.5px] border-dark-line p-6">
                <div className="font-mono text-[13px] text-mint">{tag}</div>
                <h3 className="font-display mt-2.5 text-[32px] leading-[0.95]">{title}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-on-dark">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container>
        <section className="flex flex-wrap gap-14 py-20">
          <SectionTitle className="flex-[1_1_320px]">Our rules<br />for AI</SectionTitle>
          <ol className="min-w-0 flex-[2_1_560px]">
            {rules.map((r, i) => (
              <li key={r} data-reveal className={`flex gap-5 border-t-[1.5px] border-ink py-5 ${i === rules.length - 1 ? 'border-b-[1.5px]' : ''}`}>
                <span className="font-display w-10 text-[32px] text-forest">{i + 1}</span>
                <span className="text-[19px] leading-normal">{r}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="flex flex-wrap gap-14 pb-20">
          <SectionTitle className="flex-[1_1_320px]">Questions</SectionTitle>
          <div className="min-w-0 flex-[2_1_560px]">
            <FaqList faqs={aiFaqs} />
          </div>
        </section>
      </Container>

      <CtaBand title={<>What&apos;s eating<br />your week?</>} href="/contact" label="Book a free 30-minute call" />
    </>
  );
}

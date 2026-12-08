import type { Metadata } from 'next';
import MissedCallDemo from '@/components/MissedCallDemo';
import { Container, CtaBand, FaqList, PageHero, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { aiFaqs } from '@/lib/site';

const description =
  'Operations help for small businesses in Chester and Richmond, VA: AI that answers leads, follows up on quotes and connects the tools you already use, so the busywork stops landing on you.';

export const metadata: Metadata = {
  title: 'AI and Automation for Small Business Operations in Chester & Richmond, VA',
  description,
  alternates: { canonical: '/ai' },
  openGraph: { title: 'Practical AI for small businesses | Vera', description, url: '/ai' },
};

const jobs = [
  ['Leads', 'Every inquiry caught', 'Calls, forms and emails land in one place, sorted, with the right person told right away.'],
  ['Follow-ups', 'Quotes that close', "Reminders and nudges go out on time, so leads don't go cold while you're on a job."],
  ['Admin', 'Less typing', 'Details entered once and passed between your tools, not retyped into three spreadsheets.'],
  ['Customers', 'Answers from your facts', 'Missed calls get a text back and common questions get answered from your real hours and prices.'],
];

const rules = [
  'You set what it can say. Anything outside that comes to you.',
  'It works inside the tools you already use. No new app to learn.',
  "If it isn't saving you time after a month, we switch it off.",
];

export default function AiPage() {
  return (
    <>
      <JsonLd data={[serviceSchema({ name: 'Operations and AI automation for small business', serviceType: 'Business process automation', description, path: '/ai' }), faqSchema(aiFaqs), breadcrumbSchema([{ name: 'Operations', path: '/ai' }])]} />
      <PageHero
        eyebrow="02 / Less busywork · AI and automation"
        title="Get your"
        accent="time back."
        lede="Leads in five places, quotes nobody followed up, the same details typed twice. We connect your tools and hand the repeat work to AI, so the business runs without everything going through you."
      >
        <MissedCallDemo />
      </PageHero>

      <section className="bg-ink py-20 text-[var(--cream)]">
        <Container>
          <SectionTitle className="mb-10">What we take off your plate</SectionTitle>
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

      <CtaBand title={<>What&apos;s eating<br />your week?</>} href="/contact" label="Book an assessment" />
    </>
  );
}

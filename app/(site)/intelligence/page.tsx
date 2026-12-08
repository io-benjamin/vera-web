import type { Metadata } from 'next';
import { Container, CtaBand, FaqList, PageHero, SectionTitle } from '@/components/Blocks';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { intelFaqs } from '@/lib/site';

const description =
  'Business reporting for small businesses in Chester and Richmond, VA: sales, jobs and leads from the tools you already use, brought into one view with a plain-English summary.';

export const metadata: Metadata = {
  title: 'Business Reporting and Dashboards for Small Businesses in Chester & Richmond, VA',
  description,
  alternates: { canonical: '/intelligence' },
  openGraph: { title: 'Know your numbers | Vera', description, url: '/intelligence' },
};

const views = [
  ['Money', 'Sales and jobs', 'What came in this week, by day, service and location, next to last month.'],
  ['Customers', 'Where they come from', 'Which calls, searches and referrals turn into paying work.'],
  ['Team', 'How the work flows', 'Leads waiting, quotes out, jobs booked and what is stuck.'],
  ['Ask', 'Answers on demand', '"How did Saturdays do this month?" answered from your own numbers.'],
];

const rules = [
  'Your numbers, from the tools you already run. Nothing to re-enter.',
  'A plain-English summary each week: what changed and what to do about it.',
  'You decide who sees what, and you can disconnect anything at any time.',
];

// Sample of the kind of summary an owner gets. Illustrative, not a client's real figures.
const sample = [
  ['Leads this week', '23', '+5'],
  ['Quotes sent', '14', '+2'],
  ['Jobs booked', '9', '+3'],
  ['Avg. reply time', '38 min', '−2 hrs'],
];

function SampleCard() {
  return (
    <div className="border-[1.5px] border-ink bg-paper p-6" aria-label="Example weekly summary">
      <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted">Example · weekly summary</div>
      <dl className="mt-4 grid grid-cols-2 gap-px bg-[var(--line)]">
        {sample.map(([k, v, d]) => (
          <div key={k} className="bg-paper p-4">
            <dt className="text-[14px] text-body">{k}</dt>
            <dd className="font-display mt-1 text-[40px] leading-none">{v}</dd>
            <dd className="font-mono mt-1 text-[12px] text-forest">{d} vs last week</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-[16px] leading-relaxed">Replies got faster after the new lead alerts. Most new jobs came from Google. Two quotes over $5,000 are waiting on a follow-up.</p>
    </div>
  );
}

export default function IntelligencePage() {
  return (
    <>
      <JsonLd data={[serviceSchema({ name: 'Business reporting and dashboards', serviceType: 'Business intelligence', description, path: '/intelligence' }), faqSchema(intelFaqs), breadcrumbSchema([{ name: 'Intelligence', path: '/intelligence' }])]} />
      <PageHero
        eyebrow="03 / Clear numbers · Reporting"
        title="Know your"
        accent="numbers."
        lede="Sales in the POS, jobs in a spreadsheet, leads in your inbox, books in QuickBooks. We bring it into one view, so you can see how the business is really doing without pulling reports at midnight."
      >
        <SampleCard />
      </PageHero>

      <section className="bg-ink py-20 text-[var(--cream)]">
        <Container>
          <SectionTitle className="mb-10">What you see</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {views.map(([tag, title, desc]) => (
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
          <SectionTitle className="flex-[1_1_320px]">How it<br />works for you</SectionTitle>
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
            <FaqList faqs={intelFaqs} />
          </div>
        </section>
      </Container>

      <CtaBand title={<>What would you<br />want to know?</>} href="/contact" label="Book an assessment" />
    </>
  );
}

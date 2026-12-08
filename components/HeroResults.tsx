// Hero visual: the three results Vera delivers, shown as one owner's week.
// Example numbers only, labelled as such.
const bars = [14, 18, 16, 22, 25, 24, 31, 36];

const leads = [
  ['Roof repair quote', 'Answered in 2 min'],
  ['Missed call, 6:42 PM', 'Text sent back'],
  ['Catering inquiry', 'Booked a call'],
];

export default function HeroResults() {
  const max = Math.max(...bars);
  return (
    <div className="relative flex flex-col gap-3" role="img" aria-label="Example results: calls from Google up 38% this month, every new lead answered within minutes, and a weekly summary of the business.">
      <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted">Example · one owner&apos;s week with Vera</div>

      <div data-reveal className="border-[1.5px] border-ink bg-paper p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[12px] text-forest">01 · More customers</div>
            <div className="mt-1 text-[15px] text-body">Calls from Google this month</div>
          </div>
          <div className="text-right">
            <div className="font-display text-[44px] leading-none">36</div>
            <div className="font-mono text-[12px] text-forest">+38%</div>
          </div>
        </div>
        <div className="mt-3 flex h-14 items-end gap-1.5" aria-hidden="true">
          {bars.map((b, i) => (
            <span key={i} className={i === bars.length - 1 ? 'bg-forest' : 'bg-[var(--mint)]'} style={{ height: `${(b / max) * 100}%`, flex: 1 }} />
          ))}
        </div>
      </div>

      <div data-reveal className="border-[1.5px] border-ink bg-paper p-5">
        <div className="flex items-baseline justify-between gap-4">
          <div className="font-mono text-[12px] text-forest">02 · Every lead answered</div>
          <div className="font-mono text-[12px] text-muted">31 of 31 this week</div>
        </div>
        <ul className="mt-3 divide-y divide-[var(--line)]">
          {leads.map(([what, status]) => (
            <li key={what} className="flex items-center justify-between gap-3 py-2 text-[15px]">
              <span className="font-semibold">{what}</span>
              <span className="flex items-center gap-1.5 text-forest"><span aria-hidden="true">✓</span>{status}</span>
            </li>
          ))}
        </ul>
      </div>

      <div data-reveal className="border-[1.5px] border-ink bg-ink p-5 text-[var(--cream)]">
        <div className="font-mono text-[12px] text-mint">03 · Clear numbers · Monday summary</div>
        <p className="mt-2 text-[16px] leading-relaxed">
          Sales were up 12% last week. Most new jobs came from Google. Two quotes over $5,000 are waiting on a follow-up.
        </p>
      </div>
    </div>
  );
}

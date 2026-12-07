'use client';

import { useTicker } from './useTicker';

type Msg = { at: number; who: 'sys' | 'us' | 'them'; text: string };

// One loop per kind of business, so the demo doesn't read as being for one industry.
const SCENARIOS: { label: string; script: Msg[] }[] = [
  {
    label: 'Plumbing company',
    script: [
      { at: 0, who: 'sys', text: 'Missed call · 6:12 PM' },
      { at: 20, who: 'us', text: "Hi, sorry we missed you! We're on a job right now. What's going on, and what's the address? We can usually get someone out tomorrow morning." },
      { at: 120, who: 'them', text: 'Water heater leaking, 4410 Iron Bridge Rd' },
      { at: 150, who: 'us', text: 'Thanks! Booked you for 8–10 AM tomorrow. You’ll get a text when the tech is on the way.' },
      { at: 210, who: 'sys', text: 'Job booked · handled by AI' },
    ],
  },
  {
    label: 'Hair salon',
    script: [
      { at: 0, who: 'sys', text: 'Missed call · 2:47 PM' },
      { at: 20, who: 'us', text: "Hi! Sorry we missed you, we're with a client. Want to book online? Here's our link, or reply with a day and time." },
      { at: 120, who: 'them', text: 'Saturday morning for a cut?' },
      { at: 150, who: 'us', text: 'You’re in for Saturday at 10:30 AM. See you then!' },
      { at: 210, who: 'sys', text: 'Appointment booked · handled by AI' },
    ],
  },
  {
    label: 'Restaurant',
    script: [
      { at: 0, who: 'sys', text: 'Missed call · 7:42 PM' },
      { at: 20, who: 'us', text: "Hey, sorry we missed you! We're open till 8:30 tonight. Here's the menu. Want to order ahead for pickup?" },
      { at: 120, who: 'them', text: '2 of the specials for pickup?' },
      { at: 150, who: 'us', text: 'Got it! Sent to the kitchen. About 15 minutes. See you soon.' },
      { at: 210, who: 'sys', text: 'Order passed to the team · handled by AI' },
    ],
  },
];

const LOOP = 260;

// A phone shows a missed call turning into a booking or order through an automatic text-back.
export default function MissedCallDemo() {
  const { ref, tick } = useTicker(60, LOOP - 1);
  const scenario = SCENARIOS[Math.floor(tick / LOOP) % SCENARIOS.length];
  const t = tick % LOOP;
  const msgs = scenario.script.filter((m) => t >= m.at).map((m) => ({
    ...m,
    shown: m.who === 'us' ? m.text.slice(0, Math.min(m.text.length, Math.floor((t - m.at) * 2.2))) : m.text,
  }));

  return (
    <div ref={ref} className="mx-auto w-full max-w-[400px] rounded-[36px] bg-ink p-3.5" role="img" aria-label="Example: a missed call to a local business gets an automatic text back and turns into a booking.">
      <div className="flex h-[560px] flex-col overflow-hidden rounded-[26px] bg-paper" aria-hidden="true">
        <div className="flex items-center justify-between border-b border-[var(--line-soft)] px-5 py-4">
          <div>
            <div className="text-[16px] font-semibold">(804) •••-••12</div>
            <div className="font-mono text-[11px] text-muted">Example · {scenario.label}</div>
          </div>
          <span className="font-mono bg-forest px-2 py-1 text-[11px] text-white">AUTO</span>
        </div>
        <div className="flex flex-auto flex-col gap-3 p-4">
          {msgs.map((m) =>
            m.who === 'sys' ? (
              <div key={m.at} className="font-mono self-center px-2 py-1 text-[11px] uppercase tracking-[0.06em] text-muted">{m.shown}</div>
            ) : (
              <div
                key={m.at}
                className={`max-w-[82%] px-3.5 py-2.5 text-[15px] leading-snug ${m.who === 'us' ? 'self-end rounded-[16px_16px_4px_16px] bg-forest text-white' : 'self-start rounded-[16px_16px_16px_4px] bg-[var(--line-soft)] text-ink'}`}
              >
                {m.shown}
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

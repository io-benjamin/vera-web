'use client';

import { useTicker } from './useTicker';

const SCRIPT = [
  { at: 0, who: 'sys', text: 'Missed call · 7:42 PM' },
  { at: 20, who: 'us', text: "Hey, it's Tacontigo! Sorry we missed you. We're open till 8:30 tonight. Menu: rvatacontigo.com/menu. Want to order ahead?" },
  { at: 120, who: 'them', text: '2 birria tacos for pickup?' },
  { at: 150, who: 'us', text: 'Got it! Sent to the truck. About 15 minutes. See you soon.' },
  { at: 210, who: 'sys', text: 'Order passed to the team · handled by AI' },
] as const;

// A phone shows a missed call turning into a pickup order through an automatic text-back.
export default function MissedCallDemo() {
  const { ref, tick } = useTicker(60, 259);
  const t = tick % 260;
  const msgs = SCRIPT.filter((m) => t >= m.at).map((m) => ({
    ...m,
    shown: m.who === 'us' ? m.text.slice(0, Math.min(m.text.length, Math.floor((t - m.at) * 2.2))) : m.text,
  }));

  return (
    <div ref={ref} className="mx-auto w-full max-w-[400px] rounded-[36px] bg-ink p-3.5" role="img" aria-label="Example: a missed call gets an automatic text back and turns into a pickup order.">
      <div className="flex h-[560px] flex-col overflow-hidden rounded-[26px] bg-paper" aria-hidden="true">
        <div className="flex items-center justify-between border-b border-[var(--line-soft)] px-5 py-4">
          <div>
            <div className="text-[16px] font-semibold">(804) •••-••12</div>
            <div className="font-mono text-[11px] text-muted">Example business line</div>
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

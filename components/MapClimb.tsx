'use client';

import { useTicker } from './useTicker';

const QUERIES = ['plumber near me', 'hair salon chester va', 'dentist open saturday', 'roof repair midlothian', 'tacos near me', 'auto repair near me'];
const OUR_RANK = [6, 4, 3, 2, 1, 1];
const OTHERS = ['Competitor A', 'Competitor B', 'Competitor C', 'Competitor D', 'Competitor E'];
const STEP_TICKS = 32;

// Hero animation: a search types itself while "Your business" climbs the map results.
export default function MapClimb() {
  const { ref, tick } = useTicker(90, STEP_TICKS * 5 + STEP_TICKS - 1);
  const step = Math.floor(tick / STEP_TICKS) % OUR_RANK.length;
  const q = QUERIES[step];
  const typed = q.slice(0, Math.min(q.length, (tick % STEP_TICKS) * 2));
  const ours = OUR_RANK[step];
  const slots = [1, 2, 3, 4, 5, 6].filter((n) => n !== ours);
  const rows = [{ name: 'Your business', rank: ours, me: true }, ...OTHERS.map((name, i) => ({ name, rank: slots[i], me: false }))];
  const pinR = 6 + (7 - ours) * 2.5;

  return (
    <div ref={ref} className="relative min-h-[560px] border border-line bg-paper" role="img" aria-label="Animation: a local search on Google while your business climbs from sixth to first place in the map results.">
      <svg viewBox="0 0 520 560" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g stroke="var(--line)" strokeWidth="10" fill="none" strokeLinecap="round">
          <path d="M-20 120 C 120 140, 260 90, 540 150" />
          <path d="M-20 330 L 540 280" />
          <path d="M140 -20 C 160 200, 110 380, 170 580" />
          <path d="M380 -20 L 350 580" />
          <path d="M-20 470 C 200 430, 330 520, 540 470" />
        </g>
        <g stroke="var(--line-soft)" strokeWidth="4" fill="none">
          <path d="M-20 220 L 540 210" />
          <path d="M260 -20 L 270 580" />
          <path d="M460 -20 L 470 580" />
        </g>
        {[[95, 190], [320, 250], [430, 400], [210, 440]].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" fill="var(--pin)" />
        ))}
      </svg>
      {/* The pulse and pin sit on their own layer, so the looping pulse doesn't repaint the whole map. */}
      <svg viewBox="0 0 520 560" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" style={{ willChange: 'transform' }} aria-hidden="true">
        <circle className="vera-pin-pulse" cx="250" cy="320" r="16" fill="var(--forest)" />
        <circle cx="250" cy="320" r={pinR} fill="var(--forest)" stroke="var(--paper)" strokeWidth="3" style={{ transition: 'r 600ms ease' }} />
      </svg>

      <div className="font-mono absolute left-6 right-6 top-6 flex items-center gap-3 bg-ink px-5 py-4 text-[17px] text-[var(--cream)]" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        <span>
          {typed}
          <span className="vera-caret text-mint">▌</span>
        </span>
      </div>

      <div className="absolute bottom-6 left-6 right-6 h-[336px] border border-line bg-paper" aria-hidden="true">
        <div className="font-mono border-b border-line px-4 py-2.5 text-[11px] uppercase tracking-[0.08em] text-muted">Map results · organic</div>
        <div className="relative h-[296px] overflow-hidden">
          {rows.map((r) => (
            <div
              key={r.name}
              className="absolute inset-x-0 top-0 flex h-14 items-center gap-3 border-b border-[var(--line-soft)] px-4"
              style={{
                transform: `translateY(${(r.rank - 1) * 59}px)`,
                opacity: r.rank > 5 ? 0 : 1,
                background: r.me ? 'var(--forest)' : 'var(--paper)',
                color: r.me ? '#fff' : 'var(--ink)',
                zIndex: r.me ? 2 : 1,
                transition: 'transform 700ms cubic-bezier(.2,.8,.2,1), opacity 400ms',
              }}
            >
              <span className="font-display w-[34px] text-[30px]">{r.rank}</span>
              <span className="flex-auto text-[17px] font-semibold">{r.name}</span>
              <span className="font-mono text-[12px]">{r.me ? (r.rank === 1 ? 'TOP SPOT' : 'CLIMBING') : ''}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
